# SafeDescent Prototype Incident Response Playbook

This playbook standardises handling of telemetry and alerts in the SafeDescent demonstration. It is not an operational safety procedure for a real workplace.

> **Critical limitation:** SafeDescent is a proof of concept. Simulated values and uncalibrated prototype sensors must not make real-world safety decisions, determine atmospheric safety, or authorise confined-space entry. Follow approved site procedures and qualified safety personnel.

## 1. Roles

| Role | Responsibility |
|---|---|
| Dashboard operator | Monitor events, verify provenance, record acknowledgement |
| Demonstration lead | Coordinate the demo and contact designated responders |
| Technical maintainer | Investigate device, network, API, and data-quality failures |
| Qualified safety responder | Make real-world decisions under approved site procedures |

A dashboard operator must not substitute a prototype status for a qualified safety assessment.

## 2. Alert triage

For each alert, capture the event ID, event and received timestamps, pseudonymous worker/device IDs, zone and zone source, sensor/vital fields and provenance, exposure duration if supplied, device freshness, and acknowledgement/escalation record.

1. **Check provenance.** Determine whether the event is LIVE, SIMULATED, or UNKNOWN. Treat absent or ambiguous provenance as UNKNOWN.
2. **Check freshness.** Compare event and last-seen timestamps with current time. Stale telemetry is not a current condition.
3. **Check completeness.** Identify missing, malformed, out-of-range, or contradictory fields.
4. **Acknowledge.** Record who reviewed the event and when. Acknowledgement means receipt, not resolution.
5. **Escalate.** Follow the site's established contact and emergency process. Do not wait for a dashboard threshold if a person reports distress or an emergency is suspected.
6. **Record outcome.** Preserve the event reference, actions, and unresolved limitations.

## 3. Demonstration severity labels

These labels organise prototype test cases only; they are not validated hazard thresholds.

| Label | Demonstration meaning | Operator action |
|---|---|---|
| INFO | Routine telemetry or system status | Review during normal monitoring |
| REVIEW | Missing, stale, unusual, or conflicting data | Verify device and data quality; record uncertainty |
| ESCALATE | A configured demo rule triggers or a participant reports concern | Notify the demo lead and follow the human response process |
| SYSTEM-FAULT | API, device, or communications failure prevents reliable monitoring | Mark monitoring unavailable and notify the technical maintainer |

Never map a raw MQ-2 ADC value directly to gas concentration in ppm. An MQ-2 is not an oxygen, carbon dioxide, or hydrogen sulphide detector.

## 4. Communication or telemetry loss

1. Mark the device or dashboard state unavailable / stale.
2. Record the last successful event timestamp and affected device ID.
3. Check power, network, device logs, and API health without assuming the worker is safe.
4. Notify the designated human contact according to the demonstration plan.
5. Do not replace missing readings with zero or present the last value as current.
6. Resume monitoring only after a fresh event is received and provenance is confirmed.

Loss of telemetry is a system fault, not evidence that a hazard has cleared.

## 5. Duplicate, delayed, or out-of-order events

- Preserve original event and server-received timestamps separately when available.
- Use a stable event identifier or documented deduplication key.
- Do not silently discard conflicting events.
- Flag delayed or out-of-order messages for review.
- Do not use arrival order alone to infer chronology.

## 6. Acknowledgement and escalation record

| Field | Value |
|---|---|
| Event ID | |
| Severity label | |
| Provenance | LIVE / SIMULATED / UNKNOWN |
| Event timestamp | |
| Received timestamp | |
| Operator | |
| Acknowledged at | |
| Escalated to / channel | |
| Action reference | |
| Current status | OPEN / MONITORING / CLOSED |
| Closure reason and timestamp | |

A CLOSED status requires a reason. Do not close an event solely because it disappeared from the latest dashboard view.

## 7. Post-incident review

Review whether the event was received and displayed correctly, provenance and freshness were visible, invalid fields were identifiable, acknowledgement and escalation were recorded, delayed events caused confusion, and the dashboard implied more certainty than the data supported. Separate software defects, sensor limitations, operator workflow issues, and simulation assumptions.

## 8. Safe demonstration checklist

- [ ] All participants know when a scenario is simulated.
- [ ] Synthetic telemetry is visibly labelled.
- [ ] No unvalidated prototype is used in a real hazardous environment.
- [ ] A human lead and communication method are designated.
- [ ] Test data contains no unnecessary personal information.
- [ ] API and device failures are included in the test plan.
- [ ] Operators understand acknowledgement is not resolution.
- [ ] No prototype output authorises entry, evacuation clearance, or return to work.

## 9. Related documentation

- [Architecture](architecture.md)
- [API contract](api-contract.md)
- [Telemetry schema](telemetry-schema.md)
