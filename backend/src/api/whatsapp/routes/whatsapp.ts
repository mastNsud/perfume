export default {
  routes: [
    {
      method: 'POST',
      path: '/whatsapp-webhook',
      handler: 'whatsapp.webhook',
      config: {
        auth: false,
      },
    },
  ],
};
