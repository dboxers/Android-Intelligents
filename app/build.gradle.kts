plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

dependencies {
    implementation("androidx.activity:activity-ktx:1.9.3")
}

android {
    namespace = "com.androidintelligents.app"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.androidintelligents.app"
        minSdk = 24
        targetSdk = 35
        versionCode = 1
        versionName = "1.0"
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }
}

tasks.register<Copy>("copyWebApp") {
    from(rootProject.layout.projectDirectory)
    include("index.html", "styles.css", "app.js", "manifest.webmanifest", "sw.js", "favicon.svg")
    into(layout.projectDirectory.dir("src/main/assets"))
}

tasks.named("preBuild") {
    dependsOn("copyWebApp")
}
./gradlew :app:compileDebugKotlin --console=plain