export default function ErrorOrEmpty({ items, itemName }) {
  return (
    <>
      {items.errorMessage ? (
        <div className="mt-32 flex items-center justify-center">
          <p>{items.errorMessage}</p>
        </div>
      ) : (
        <div className="mt-32 flex items-center justify-center">
          <p>No {itemName} found</p>
        </div>
      )}
    </>
  );
}
