plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "com.ctoons.kotf"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.ctoons.kotf"
        minSdk = 26
        targetSdk = 34
        // CI passes its run number so every build installs over the last one
        versionCode = (System.getenv("GITHUB_RUN_NUMBER") ?: "1").toInt()
        versionName = "1.0.${System.getenv("GITHUB_RUN_NUMBER") ?: "0"}"
    }

    // Signing key comes from the CI environment; nothing secret lives in the repo.
    val ks = System.getenv("KOTF_KEYSTORE")
    signingConfigs {
        if (ks != null) create("kotf") {
            storeFile = file(ks)
            storePassword = System.getenv("KOTF_KEYSTORE_PASSWORD")
            keyAlias = System.getenv("KOTF_KEY_ALIAS") ?: "kotf"
            keyPassword = System.getenv("KOTF_KEYSTORE_PASSWORD")
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            signingConfig = if (ks != null) signingConfigs.getByName("kotf") else signingConfigs.getByName("debug")
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = "17" }
}
