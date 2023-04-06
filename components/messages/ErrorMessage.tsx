const ErrorMessage = ({ itemTitle }) => {
  return (
    <div className="bg flex h-[600px] flex-col items-center justify-center">
      <p className="rounded-md bg-red-50 p-2 text-sm text-red-700">
        {`Couldn't summon the ${itemTitle} items!`}
      </p>
      <p className="mt-4 text-xs font-semibold text-gray-500">
        Don&apost worry though, we are taking care of the issue. 🙂
      </p>
    </div>
  );
};

export default ErrorMessage;
