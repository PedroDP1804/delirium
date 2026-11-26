import Link from "next/link";


export default async function Home() {

  return (
    <main className="h-[100vh] bg-[url(/pseudo-logo.png)] bg-fixed bg-cover flex flex-col items-center">

        <h1 className="text-4xl mt-15">{">|>|>|> Em Construção <|<|<|< "}</h1>
  
        <h2>Sistemas:</h2>

        <Link className="text-blue-600 underline" href={"/rpg/f-m"}>Feiticeiros & Maldições</Link>
        <Link className="text-blue-600 underline" href={"/rpg/oprpg"}>Ordem</Link>

    </main>
  );
}
