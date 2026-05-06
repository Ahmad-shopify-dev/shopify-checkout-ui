import '@shopify/ui-extensions/preact';
import {render} from "preact";

// 1. Export the extension
export default async () => {
  render(<Extension />, document.body)
};

function Extension() {
  const api = /** @type {any} */ (shopify);
  const target = api.extension?.target;
  const isThankYou = target === "purchase.thank-you.block.render";
  const order = api.order.value;
  const orderNumber =
    order?.number ?? order?.orderNumber ?? order?.name ?? "Unavailable";
  const statusPageUrl = order?.orderStatusUrl;

  return (
    <s-banner heading={isThankYou ? "Thanks for your order" : "Order details"}>
      <s-stack gap="base">
        {isThankYou ? (
          <>
            <s-text>
              Your order was placed successfully. You can open the order status
              page to track fulfillment and delivery updates.
            </s-text>
            {statusPageUrl ? (
              <s-link href={statusPageUrl} target="_blank">
                Open order status page
              </s-link>
            ) : (
              <s-text>Order status link is not available yet.</s-text>
            )}
          </>
        ) : (
          <>
            <s-text>Order summary from your app extension:</s-text>
            <s-text>Order: {orderNumber}</s-text>
            {statusPageUrl ? (
              <s-link href={statusPageUrl} target="_blank">
                Refresh order status
              </s-link>
            ) : null}
          </>
        )}
      </s-stack>
    </s-banner>
  );
}