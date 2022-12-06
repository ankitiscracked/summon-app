import CommandPallete from "./CommandPallete";

export default function Layout({ children, links }) {
  return (
    <>
      <CommandPallete links={links} />
      {children}
    </>
  );
}
