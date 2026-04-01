import { env } from "$env/dynamic/public";
import * as Sentry from "@sentry/sveltekit";

Sentry.init({
	dsn: env.PUBLIC_SENTRY_DSN,
	sendDefaultPii: true
});

export const handleError = Sentry.handleErrorWithSentry();
