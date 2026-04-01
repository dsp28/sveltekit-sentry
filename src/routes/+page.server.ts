import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request }) => {
		if (await request.formData().then(d => d.get('action') === 'throw')) throw new Error('Sentry Test Error');
		return { success: true };
	},
};
