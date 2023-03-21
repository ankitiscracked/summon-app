export default function ErrorOrEmpty({ errorMessage, itemName }) {
  return (
    <>
      {errorMessage ? (
        <div className="mt-32 flex items-center justify-center">
          <p>{errorMessage}</p>
        </div>
      ) : (
        <div className="mt-32 flex items-center justify-center">
          <p>No {itemName} found</p>
        </div>
      )}
    </>
  );
}
