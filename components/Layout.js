import CommandPallete from "./CommandPallete";

export default function Layout({ children }) {
  return (
    <div className="bg-white">
      <CommandPallete />
      {children}
    </div>
  );
}
