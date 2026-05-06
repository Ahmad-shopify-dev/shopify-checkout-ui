export function GetStoreProducts({ products }) {
  return (
    <s-section heading="Store products">
      {products.length === 0 ? (
        <s-paragraph>No products found in this store.</s-paragraph>
      ) : (
        <s-box padding="base" borderWidth="base" borderRadius="base">
          <s-stack direction="block" gap="tight">
            {products.map((product) => (
              <s-paragraph key={product.id}>
                <s-text>{product.title}</s-text> - {product.status} - Inventory:{" "}
                {product.totalInventory}
              </s-paragraph>
            ))}
          </s-stack>
        </s-box>
      )}
    </s-section>
  );
}
