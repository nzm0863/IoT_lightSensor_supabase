#include <WiFi.h>
#include <HTTPClient.h>
#define WIFI_SSID ""
#define WIFI_PASSWORD ""
#define SENSOR_PIN 34

const char* SUPABASE_URL =
  "";

const char* SUPABASE_KEY =
  "";


void setup() {
  Serial.begin(115200);
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  Serial.print("WiFi connecting");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\nWiFi connected");
}

unsigned long lastTime = 0;
void loop() {
  if (millis() - lastTime >= 1000) {
    lastTime = millis();
    int lightValue = analogRead(SENSOR_PIN);

    HTTPClient http;

    http.begin(
      String(SUPABASE_URL) + "/rest/v1/lightSensor");

    http.addHeader(
      "Content-Type",
      "application/json");

    http.addHeader(
      "apikey",
      SUPABASE_KEY);

    http.addHeader(
      "Authorization",
      "Bearer " + String(SUPABASE_KEY));

    String json =
      "{\"light\":" + String(lightValue) + "}";
    int httpResponseCode =
      http.POST(json);

    String response = http.getString();

    Serial.println(httpResponseCode);
    Serial.println(response);

    Serial.println(lightValue);
    Serial.println(httpResponseCode);
    http.end();
  }
}
