import { useAppBridge } from "@shopify/app-bridge-react";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";

export const loader = async ({ request }) => {
  const { admin } = await authenticate.admin(request);

};

export const action = async ({ request }) => {
  const { admin } = await authenticate.admin(request);
};


export default function Index() {
  const shopify = useAppBridge();

  const extensionsHandler = async () => {
    const extensions = await shopify.app.extensions();
    console.log(extensions);
  }

  return (
    <s-page heading="Shopify app template">
      <s-heading>Thank you for your order!</s-heading>
      <s-button onClick={extensionsHandler}>extensions</s-button>
    </s-page>
  );
} 

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};
