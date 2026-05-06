import { useLoaderData } from "react-router";
import { authenticate } from "../shopify.server";
import { fetchJsonPlaceholderPosts } from "../services/jsonplaceholder.server";

export const loader = async ({ request }) => {
  await authenticate.admin(request);
  const posts = await fetchJsonPlaceholderPosts(5);

  return { posts };
};

export default function AdditionalPage() {
  const { posts } = useLoaderData();

  return (
    <s-page heading="Additional page">
      <s-section heading="Multiple pages">
        <s-paragraph>
          The app template comes with an additional page which demonstrates how
          to create multiple pages within app navigation using{" "}
          <s-link
            href="https://shopify.dev/docs/apps/tools/app-bridge"
            target="_blank"
          >
            App Bridge
          </s-link>
          .
        </s-paragraph>
        <s-paragraph>
          To create your own page and have it show up in the app navigation, add
          a page inside <code>app/routes</code>, and a link to it in the{" "}
          <code>&lt;ui-nav-menu&gt;</code> component found in{" "}
          <code>app/routes/app.jsx</code>.
        </s-paragraph>
      </s-section>
      <s-section heading="JSONPlaceholder posts">
        <s-stack direction="block" gap="tight">
          {posts.map((post) => (
            <s-box
              key={post.id}
              padding="base"
              borderWidth="base"
              borderRadius="base"
            >
              <s-heading>{post.title}</s-heading>
              <s-paragraph>{post.body}</s-paragraph>
            </s-box>
          ))}
        </s-stack>
      </s-section>
      <s-section slot="aside" heading="Resources">
        <s-unordered-list>
          <s-list-item>
            <s-link
              href="https://shopify.dev/docs/apps/design-guidelines/navigation#app-nav"
              target="_blank"
            >
              App nav best practices
            </s-link>
          </s-list-item>
        </s-unordered-list>
      </s-section>
    </s-page>
  );
}
