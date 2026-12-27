const fs = require('fs');
const path = require('path');

const resDir = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'res');
const srcIconsDir = path.join(__dirname, '..', 'build', 'android-icons');

// 1. Copy crisp circular Lữ đoàn Pháo binh 16 icons into all mipmap folders
const densities = ['mipmap-mdpi', 'mipmap-hdpi', 'mipmap-xhdpi', 'mipmap-xxhdpi', 'mipmap-xxxhdpi'];
for (const d of densities) {
  const dest = path.join(resDir, d);
  fs.mkdirSync(dest, { recursive: true });
  for (const fname of ['ic_launcher.png', 'ic_launcher_round.png', 'ic_launcher_foreground.png']) {
    const src = path.join(srcIconsDir, d, fname);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(dest, fname));
    }
  }
}

// Remove adaptive XML icons so Android launchers display the full crisp circular emblem directly
const anyDpiDir = path.join(resDir, 'mipmap-anydpi-v26');
if (fs.existsSync(anyDpiDir)) {
  fs.rmSync(anyDpiDir, { recursive: true, force: true });
}

// 2. Patch MainActivity.java to add native AndroidBridge (save Word/Excel/JSON to Downloads + Copy clipboard)
const javaDir = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'java', 'vn', 'qdnd', 'qlqs', 'c6d2l16');
fs.mkdirSync(javaDir, { recursive: true });

const mainActivityJava = `package vn.qdnd.qlqs.c6d2l16;

import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.ContentValues;
import android.content.Context;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import android.widget.Toast;

import com.getcapacitor.BridgeActivity;

import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        if (this.bridge != null && this.bridge.getWebView() != null) {
            this.bridge.getWebView().addJavascriptInterface(new AndroidBridge(this), "AndroidBridge");
        }
    }

    public static class AndroidBridge {
        private final Context ctx;
        public AndroidBridge(Context ctx) { this.ctx = ctx; }

        @JavascriptInterface
        public void copyText(String text) {
            ClipboardManager cm = (ClipboardManager) ctx.getSystemService(Context.CLIPBOARD_SERVICE);
            if (cm != null) {
                cm.setPrimaryClip(ClipData.newPlainText("BaoCaoQuanSo", text));
            }
        }

        @JavascriptInterface
        public String saveFile(String fileName, String base64Data, String mimeType) {
            try {
                byte[] data = Base64.decode(base64Data, Base64.DEFAULT);
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    ContentValues values = new ContentValues();
                    values.put(MediaStore.Downloads.DISPLAY_NAME, fileName);
                    values.put(MediaStore.Downloads.MIME_TYPE, mimeType != null ? mimeType : "application/octet-stream");
                    values.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/QuanLyQuanSo");
                    Uri uri = ctx.getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
                    if (uri != null) {
                        try (OutputStream os = ctx.getContentResolver().openOutputStream(uri)) {
                            if (os != null) {
                                os.write(new byte[]{(byte)0xEF, (byte)0xBB, (byte)0xBF});
                                os.write(data);
                            }
                        }
                        return "Downloads/QuanLyQuanSo/" + fileName;
                    }
                }
                File dir = new File(Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS), "QuanLyQuanSo");
                if (!dir.exists()) dir.mkdirs();
                File out = new File(dir, fileName);
                try (FileOutputStream fos = new FileOutputStream(out)) {
                    fos.write(new byte[]{(byte)0xEF, (byte)0xBB, (byte)0xBF});
                    fos.write(data);
                }
                return out.getAbsolutePath();
            } catch (Exception e) {
                return "Loi luu tep: " + e.getMessage();
            }
        }
    }
}
`;

fs.writeFileSync(path.join(javaDir, 'MainActivity.java'), mainActivityJava, 'utf8');
console.log('Android icons & MainActivity AndroidBridge configured successfully!');
