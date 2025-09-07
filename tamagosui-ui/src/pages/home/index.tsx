import { useQueryOwnedPet } from "@/hooks/useQueryOwnedPet";
import { useCurrentAccount } from "@mysten/dapp-kit";
import AdoptComponent from "./AdoptComponent";
import PetComponent from "./PetComponent";
import Header from "@/components/Header";
import CalendarNgaji from "@/components/CalendarNgaji";


export default function HomePage() {
  const currentAccount = useCurrentAccount();
  const { data: ownedPet, isPending: isOwnedPetLoading } = useQueryOwnedPet();

  return (
    <div className="min-h-screen flex flex-col bg-transparent bg-[url('/175723446901757lrdf53.gif)]bg-no-repeat bg-cover bg-center">
      <Header />
      <main className="flex-grow flex flex-col items-center justify-center p-4 pt-24 gap-8">
        {!currentAccount ? (
          <div className="text-center p-8 border-4 border-primary bg-background shadow-[8px_8px_0px_#000]">
            <h2 className="text-4xl uppercase">Please Connect Wallet</h2>
          </div>
        ) : isOwnedPetLoading ? (
          <div className="text-center p-8 border-4 border-primary bg-background shadow-[8px_8px_0px_#000]">
            <h2 className="text-4xl uppercase">Loading Pet...</h2>
          </div>
        ) : ownedPet ? (
          <>
            <PetComponent pet={ownedPet} />
            <CalendarNgaji /> {/* ✅ ditampilkan setelah Pet */}
          </>
        ) : (
          <AdoptComponent />
        )}
      </main>
    </div>
  );
}
