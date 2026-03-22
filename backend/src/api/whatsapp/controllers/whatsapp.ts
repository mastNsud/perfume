import type { Core } from '@strapi/strapi';

export default ({ strapi }: { strapi: Core.Strapi }) => ({
  async webhook(ctx: any) {
    try {
      const { Body, From } = ctx.request.body || {};
      const inboundMessage = Body?.trim().toLowerCase() || '';

      // Simple keyword routing
      if (inboundMessage.includes('order')) {
        const newOrder = await strapi.documents('api::order.order').create({
          data: {
            Customer_Name: 'WhatsApp User',
            WhatsApp_No: From || 'Unknown',
            Amount: 1500, // Placeholder
            Status: 'Pending',
          },
        });

        const reply = `We've initiated an order for you. Payment link: https://rzp.io/l/dummy`;
        
        ctx.set('Content-Type', 'text/xml');
        return ctx.send(`
          <Response>
            <Message>
              <Body>${reply}</Body>
            </Message>
          </Response>
        `);
      }

      // Default: fetch top products
      const products = await strapi.documents('api::product.product').findMany({
        limit: 3,
      });

      let productList = 'Welcome to Kannauj Luxury Perfumes!\nOur Top Scents:\n';
      products.forEach((p: any) => {
        productList += `- ${p.Name || 'Perfume'}: ₹${p.Price || 0}\n`;
      });
      productList += `\nReply with 'order' to purchase!`;

      ctx.set('Content-Type', 'text/xml');
      return ctx.send(`
        <Response>
          <Message>
            <Body>${productList}</Body>
          </Message>
        </Response>
      `);
    } catch (err: any) {
      strapi.log.error('WhatsApp Webhook Error:', err);
      ctx.set('Content-Type', 'text/xml');
      return ctx.send(`
        <Response>
          <Message>
            <Body>Sorry, we encountered an error processing your request.</Body>
          </Message>
        </Response>
      `);
    }
  }
});
