package com.ctoons.kotf

import android.annotation.SuppressLint
import android.app.Activity
import android.content.BroadcastReceiver
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.Drawable
import android.graphics.drawable.GradientDrawable
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.provider.Settings
import android.text.Editable
import android.text.TextWatcher
import android.view.Gravity
import android.view.MotionEvent
import android.view.View
import android.view.ViewGroup
import android.view.WindowInsets
import android.view.WindowManager
import android.view.inputmethod.InputMethodManager
import android.webkit.WebChromeClient
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.BaseAdapter
import android.widget.EditText
import android.widget.FrameLayout
import android.widget.GridView
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.TextView
import android.widget.Toast
import kotlin.concurrent.thread

class MainActivity : Activity() {

    companion object {
        const val DASH_URL = "https://ctoons1503.github.io/tablet-dash/"
        const val DASH_HOST = "ctoons1503.github.io"
        const val CYAN = 0xFF4FD8FF.toInt()
        const val DIM = 0xFF4F8EA3.toInt()
        const val LINE = 0xFF1B5A70.toInt()
        const val BG = 0xFF03101A.toInt()
        const val RELOAD_EVERY_MS = 6L * 60 * 60 * 1000 // pick up dashboard updates
    }

    data class App(val label: String, val pkg: String, val cls: String, val icon: Drawable)

    private val ui = Handler(Looper.getMainLooper())
    private lateinit var web: WebView
    private lateinit var drawer: LinearLayout
    private lateinit var header: LinearLayout
    private lateinit var search: EditText
    private lateinit var grid: GridView
    private lateinit var handle: TextView
    private lateinit var offline: TextView
    private val adapter = AppAdapter()
    private var allApps: List<App> = emptyList()
    private var drawerOpen = false
    private var downX = 0f
    private var downY = 0f
    private var downInHeader = false

    private val prefs by lazy { getSharedPreferences("kotf", MODE_PRIVATE) }
    private val lite get() = prefs.getBoolean("lite", false)
    private fun dashUrl() = if (lite) "$DASH_URL?lite=1" else DASH_URL
    private fun dp(v: Int) = (v * resources.displayMetrics.density).toInt()

    private val packageReceiver = object : BroadcastReceiver() {
        override fun onReceive(c: Context, i: Intent) = loadApps()
    }
    private val periodicReload = object : Runnable {
        override fun run() { web.reload(); ui.postDelayed(this, RELOAD_EVERY_MS) }
    }
    private val retry = Runnable { offline.visibility = View.GONE; web.loadUrl(dashUrl()) }

    // ------------------------------------------------------------------ setup
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)

        val root = FrameLayout(this).apply { setBackgroundColor(BG) }
        web = buildWebView()
        root.addView(web, FrameLayout.LayoutParams(-1, -1))

        offline = label("SIGNAL LOST · RETRYING", 18, CYAN).apply {
            gravity = Gravity.CENTER; visibility = View.GONE; setBackgroundColor(BG)
        }
        root.addView(offline, FrameLayout.LayoutParams(-1, -1))

        handle = label("︿  APPS", 13, DIM).apply {
            gravity = Gravity.CENTER
            letterSpacing = 0.2f
            setPadding(dp(24), dp(6), dp(24), dp(10))
            setOnClickListener { openDrawer() }
        }
        root.addView(handle, FrameLayout.LayoutParams(-2, -2, Gravity.BOTTOM or Gravity.CENTER_HORIZONTAL))

        drawer = buildDrawer()
        root.addView(drawer, FrameLayout.LayoutParams(-1, -1))

        setContentView(root)
        web.loadUrl(dashUrl())
        loadApps()

        val f = IntentFilter().apply {
            addAction(Intent.ACTION_PACKAGE_ADDED)
            addAction(Intent.ACTION_PACKAGE_REMOVED)
            addAction(Intent.ACTION_PACKAGE_CHANGED)
            addDataScheme("package")
        }
        if (Build.VERSION.SDK_INT >= 33) registerReceiver(packageReceiver, f, Context.RECEIVER_EXPORTED)
        else registerReceiver(packageReceiver, f)
        ui.postDelayed(periodicReload, RELOAD_EVERY_MS)
    }

    @SuppressLint("SetJavaScriptEnabled")
    private fun buildWebView() = WebView(this).apply {
        setBackgroundColor(BG)
        settings.javaScriptEnabled = true
        settings.domStorageEnabled = true
        settings.mediaPlaybackRequiresUserGesture = false
        settings.loadWithOverviewMode = true
        settings.useWideViewPort = true
        overScrollMode = View.OVER_SCROLL_NEVER
        webChromeClient = WebChromeClient()
        webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(v: WebView, r: WebResourceRequest): Boolean {
                if (r.url.host == DASH_HOST) return false
                runCatching { startActivity(Intent(Intent.ACTION_VIEW, r.url).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) }
                return true
            }
            override fun onReceivedError(v: WebView, r: WebResourceRequest, e: WebResourceError) {
                if (r.isForMainFrame) {
                    offline.visibility = View.VISIBLE
                    ui.removeCallbacks(retry)
                    ui.postDelayed(retry, 30_000)
                }
            }
            override fun onPageFinished(v: WebView, url: String) {
                if (offline.visibility == View.VISIBLE && !url.startsWith("data:")) offline.visibility = View.GONE
            }
        }
    }

    private fun buildDrawer(): LinearLayout {
        val panel = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(0xF203101A.toInt())
            setPadding(dp(28), dp(20), dp(28), dp(12))
            visibility = View.GONE
            isClickable = true // swallow taps so they don't reach the dashboard
        }

        header = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
        }
        header.addView(label("APPS //", 16, CYAN).apply { letterSpacing = 0.15f; setPadding(0, 0, dp(16), 0) })

        search = EditText(this).apply {
            hint = "Search apps"
            setHintTextColor(DIM); setTextColor(Color.WHITE)
            textSize = 16f; isSingleLine = true
            background = box(LINE)
            setPadding(dp(14), dp(8), dp(14), dp(8))
            addTextChangedListener(object : TextWatcher {
                override fun beforeTextChanged(s: CharSequence?, a: Int, b: Int, c: Int) {}
                override fun onTextChanged(s: CharSequence?, a: Int, b: Int, c: Int) {}
                override fun afterTextChanged(s: Editable?) = adapter.filter(s?.toString().orEmpty())
            })
        }
        header.addView(search, LinearLayout.LayoutParams(0, -2, 1f))

        header.addView(chip("RELOAD") { web.reload(); closeDrawer() })
        header.addView(chip(if (lite) "LITE: ON" else "LITE: OFF") { v ->
            prefs.edit().putBoolean("lite", !lite).apply()
            (v as TextView).text = if (lite) "LITE: ON" else "LITE: OFF"
            web.loadUrl(dashUrl())
        })
        header.addView(chip("SETTINGS") { launch(Intent(Settings.ACTION_SETTINGS)) })
        header.addView(chip("✕") { closeDrawer() })
        panel.addView(header, LinearLayout.LayoutParams(-1, -2))

        grid = GridView(this).apply {
            numColumns = GridView.AUTO_FIT
            columnWidth = dp(104)
            verticalSpacing = dp(14)
            horizontalSpacing = dp(8)
            stretchMode = GridView.STRETCH_COLUMN_WIDTH
            selector = GradientDrawable().apply { setColor(0x334FD8FF) }
            adapter = this@MainActivity.adapter
            setOnItemClickListener { _, _, pos, _ -> openApp(this@MainActivity.adapter.getItem(pos)) }
            setOnItemLongClickListener { _, _, pos, _ ->
                val a = this@MainActivity.adapter.getItem(pos)
                launch(Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:${a.pkg}")))
                true
            }
        }
        panel.addView(grid, LinearLayout.LayoutParams(-1, 0, 1f).apply { topMargin = dp(18) })
        panel.addView(label("Swipe down or press back to return · Hold an app for app info", 12, DIM).apply {
            gravity = Gravity.CENTER; setPadding(0, dp(8), 0, 0)
        })
        return panel
    }

    // ------------------------------------------------------------------ apps
    private fun loadApps() {
        thread {
            val pm = packageManager
            val i = Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER)
            val list = pm.queryIntentActivities(i, 0)
                .filter { it.activityInfo.packageName != packageName }
                .map { App(it.loadLabel(pm).toString(), it.activityInfo.packageName, it.activityInfo.name, it.loadIcon(pm)) }
                .sortedBy { it.label.lowercase() }
            ui.post { allApps = list; adapter.filter(search.text?.toString().orEmpty()) }
        }
    }

    private fun openApp(a: App) {
        val i = Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER)
            .setComponent(ComponentName(a.pkg, a.cls))
            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_RESET_TASK_IF_NEEDED)
        launch(i)
    }

    private fun launch(i: Intent) {
        try { startActivity(i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); ui.postDelayed({ closeDrawer(false) }, 400) }
        catch (e: Exception) { Toast.makeText(this, "Can't open that", Toast.LENGTH_SHORT).show() }
    }

    inner class AppAdapter : BaseAdapter() {
        private var shown: List<App> = emptyList()
        fun filter(q: String) {
            shown = if (q.isBlank()) allApps else allApps.filter { it.label.contains(q.trim(), ignoreCase = true) }
            notifyDataSetChanged()
        }
        override fun getCount() = shown.size
        override fun getItem(p: Int) = shown[p]
        override fun getItemId(p: Int) = p.toLong()
        override fun getView(p: Int, convert: View?, parent: ViewGroup?): View {
            val cell = (convert as? LinearLayout) ?: LinearLayout(this@MainActivity).apply {
                orientation = LinearLayout.VERTICAL
                gravity = Gravity.CENTER_HORIZONTAL
                setPadding(dp(4), dp(8), dp(4), dp(8))
                addView(ImageView(context), LinearLayout.LayoutParams(dp(56), dp(56)))
                addView(label("", 12, 0xFFC9F2FF.toInt()).apply {
                    gravity = Gravity.CENTER; maxLines = 2
                    ellipsize = android.text.TextUtils.TruncateAt.END
                    setPadding(0, dp(6), 0, 0)
                }, LinearLayout.LayoutParams(-1, -2))
            }
            val a = shown[p]
            (cell.getChildAt(0) as ImageView).setImageDrawable(a.icon)
            (cell.getChildAt(1) as TextView).text = a.label
            return cell
        }
    }

    // ------------------------------------------------------------------ drawer + gestures
    private fun openDrawer() {
        if (drawerOpen) return
        drawerOpen = true
        search.setText("")
        grid.setSelection(0)
        drawer.translationY = drawer.height.toFloat().coerceAtLeast(dp(600).toFloat())
        drawer.visibility = View.VISIBLE
        drawer.animate().translationY(0f).setDuration(220).start()
        handle.visibility = View.GONE
    }

    private fun closeDrawer(animate: Boolean = true) {
        if (!drawerOpen) return
        drawerOpen = false
        (getSystemService(INPUT_METHOD_SERVICE) as InputMethodManager).hideSoftInputFromWindow(search.windowToken, 0)
        search.clearFocus()
        val done = { drawer.visibility = View.GONE; handle.visibility = View.VISIBLE }
        if (animate) drawer.animate().translationY(drawer.height.toFloat()).setDuration(200).withEndAction { done() }.start()
        else done()
    }

    override fun dispatchTouchEvent(ev: MotionEvent): Boolean {
        val h = window.decorView.height.toFloat()
        when (ev.actionMasked) {
            MotionEvent.ACTION_DOWN -> {
                downX = ev.rawX; downY = ev.rawY
                downInHeader = drawerOpen && ev.rawY < header.bottom + dp(40)
            }
            MotionEvent.ACTION_UP -> {
                val dy = ev.rawY - downY
                val dx = kotlin.math.abs(ev.rawX - downX)
                // swipe up from the lower third opens the drawer
                if (!drawerOpen && downY > h * 0.66f && dy < -dp(90) && dx < kotlin.math.abs(dy)) { openDrawer(); return true }
                // swipe down from the drawer header, or on the grid while it is scrolled to the top, closes it
                val gridAtTop = grid.firstVisiblePosition == 0 && (grid.getChildAt(0)?.top ?: 0) >= 0
                if (drawerOpen && dy > dp(110) && dx < dy && (downInHeader || gridAtTop)) { closeDrawer(); return true }
            }
        }
        return super.dispatchTouchEvent(ev)
    }

    @Deprecated("Launcher handles back itself")
    override fun onBackPressed() {
        if (drawerOpen) closeDrawer()
        // as the home screen, back otherwise does nothing
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        // Home pressed while already home: close the drawer
        closeDrawer()
    }

    // ------------------------------------------------------------------ fullscreen
    override fun onResume() {
        super.onResume()
        hideStatusBar()
        web.onResume()
    }

    override fun onPause() {
        web.onPause()
        super.onPause()
    }

    override fun onWindowFocusChanged(hasFocus: Boolean) {
        super.onWindowFocusChanged(hasFocus)
        if (hasFocus) hideStatusBar()
    }

    @Suppress("DEPRECATION")
    private fun hideStatusBar() {
        if (Build.VERSION.SDK_INT >= 30) {
            window.insetsController?.hide(WindowInsets.Type.statusBars())
        } else {
            window.decorView.systemUiVisibility = View.SYSTEM_UI_FLAG_FULLSCREEN or View.SYSTEM_UI_FLAG_LAYOUT_STABLE
        }
    }

    override fun onDestroy() {
        runCatching { unregisterReceiver(packageReceiver) }
        ui.removeCallbacksAndMessages(null)
        web.destroy()
        super.onDestroy()
    }

    // ------------------------------------------------------------------ small view helpers
    private fun label(t: String, sp: Int, color: Int) = TextView(this).apply {
        text = t; textSize = sp.toFloat(); setTextColor(color); typeface = Typeface.MONOSPACE
    }

    private fun box(stroke: Int) = GradientDrawable().apply {
        setColor(0x1A4FD8FF); setStroke(dp(1), stroke); cornerRadius = dp(2).toFloat()
    }

    private fun chip(t: String, onClick: (View) -> Unit) = label(t, 13, CYAN).apply {
        background = box(LINE)
        setPadding(dp(14), dp(10), dp(14), dp(10))
        setOnClickListener { onClick(it) }
        layoutParams = LinearLayout.LayoutParams(-2, -2).apply { leftMargin = dp(10) }
    }
}
