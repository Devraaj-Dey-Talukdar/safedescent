import unittest
from datetime import datetime, timedelta, timezone, tzinfo

from app.schemas import validate_aware_timestamp


class TimestampValidationTests(unittest.TestCase):
    def test_accepts_utc_timestamp(self):
        value = datetime(2026, 12, 28, 12, 0, tzinfo=timezone.utc)
        self.assertIs(validate_aware_timestamp(value), value)

    def test_accepts_non_utc_offset(self):
        offset = timezone(timedelta(hours=5, minutes=30))
        value = datetime(2026, 12, 28, 17, 30, tzinfo=offset)
        self.assertIs(validate_aware_timestamp(value), value)

    def test_rejects_naive_timestamp(self):
        value = datetime(2026, 12, 28, 12, 0)
        with self.assertRaisesRegex(ValueError, "must include a timezone"):
            validate_aware_timestamp(value)

    def test_rejects_timezone_without_offset(self):
        class EmptyTimezone(tzinfo):
            def utcoffset(self, dt):
                return None

        value = datetime(2026, 12, 28, 12, 0, tzinfo=EmptyTimezone())
        with self.assertRaisesRegex(ValueError, "must include a timezone"):
            validate_aware_timestamp(value)


if __name__ == "__main__":
    unittest.main()
