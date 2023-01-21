import CommandPallete from "./CommandPallete";

export default function Layout({ children }) {
  return (
    <>
      <CommandPallete />
      {children}
    </>
  );
}
