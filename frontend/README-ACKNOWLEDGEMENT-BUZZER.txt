SAFEDESCENT ACKNOWLEDGEMENT-LOCKED BUZZER PATCH

This patch updates the existing browser-buzzer dashboard so that the emergency
buzzer repeats until the active demo incident is acknowledged.

CHANGES
- Emergency buzzer repeats its six-pulse pattern every 2.4 seconds.
- The repeating alarm is stopped by the supervisor's Acknowledge action.
- Removed the STOP BUZZER control from the wearable panel.
- Test Buzzer remains a one-shot test tone and stops automatically.
- Scenario selection, mode switching, another emergency, and Reset are locked
  while a demo incident is pending.
- The acknowledge handler ignores any event except the active pending incident.
- Browser component cleanup still closes audio when the page is unmounted or
  the tab/application is closed. Browser audio cannot be made tamper-proof.

INSTALL
Stop Vite with Ctrl+C. Extract this ZIP and replace these files in the project:
- frontend/src/App.jsx
- frontend/src/components/Wearable3D.jsx
- frontend/src/styles.css

Do not replace backend files. Restart Vite after copying the files.

TEST
1. Click TEST BUZZER: one short pattern should play and stop automatically.
2. Select an emergency scenario and click SIMULATE EMERGENCY.
3. Verify the pattern repeats every couple of seconds.
4. Verify scenario, mode, emergency and reset controls are disabled.
5. Click Acknowledge in the incident log: the buzzer should stop immediately.
6. Verify controls unlock and Reset can be used again.

NOTE
This is a browser-generated demonstration sound, not a certified alarm or a
physical ESP32 buzzer. The physical device will need its own buzzer firmware.
