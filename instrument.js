const Sentry = require("@sentry/node");

const dsn = process.env.SENTRY_DSN;

if (dsn) {
  Sentry.init({
    dsn,
    environment: process.env.NODE_ENV || "development"
  });

  console.log("Sentry monitoring enabled");

  if (
    process.env.RENDER === "true" &&
    process.env.TARQ_SENTRY_TEST === "1"
  ) {
    const eventId = Sentry.captureMessage(
      "TARQ Render production monitoring test",
      "warning"
    );

    console.log("Sentry test event ID:", eventId);

    Sentry.flush(15000)
      .then((success) => {
        console.log(
          success
            ? "SENTRY TEST FLUSH SUCCESS"
            : "SENTRY TEST FLUSH FAILED"
        );
      })
      .catch((error) => {
        console.error("Sentry test error:", error.message);
      });
  }
} else {
  console.log(
    "Sentry monitoring disabled: SENTRY_DSN not configured"
  );
}

module.exports = Sentry;
