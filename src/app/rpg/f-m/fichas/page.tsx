import { api } from "@/src/trpc/server";
import Link from "next/link";


export default async function Home() {

  const personagens = await api.personagemFM.listar_personagens()

  return (
    <main className="h-[100vh] bg-[url(/pseudo-logo.png)] bg-fixed bg-cover flex flex-col items-center">

        <h1 className="text-4xl mt-15">{">|>|>|> Em Construção <|<|<|< "}</h1>
  
        <h2>Fichas:</h2>

        {personagens.map((personagem, index)=>(
          <Link key={index} className="text-blue-600 underline" href={`/rpg/f-m/fichas/${personagem.chave}`}>{personagem.nome}</Link>
        ))}


    </main>
  );
}
