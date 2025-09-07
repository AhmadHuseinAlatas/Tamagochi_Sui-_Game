import { ConnectButton } from "@mysten/dapp-kit";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-10">
      <div className="container mx-auto flex h-35 items-center justify-between px-0">
        <h1 className="text-5xl font-bold tracking-tighter text-white/70 " >
          TAMAGOSUI
        </h1>
        <ConnectButton />
      </div>
    </header>
  );
}
