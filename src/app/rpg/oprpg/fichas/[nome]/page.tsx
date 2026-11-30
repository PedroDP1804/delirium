"use client"
import { useState } from "react";
import { angelo } from "@/src/lib/FM/angelo";
import { Abas } from "../../../_components/abas";
import { useParams } from "next/navigation";

const lista_abas = [
  {
      texto: "Principal",
      indice: 0,
  },
  {
      texto: "Poderes e Habilidades",
      indice: 1,
  },
  {
      texto: "Testes e Perícias",
      indice: 2,
  },
  {
      texto: "Inventário",
      indice: 3,
  },
  {
      texto: "Rituais",
      indice: 4,
  },
]

export default function Home() {

  const [aba, setAba] = useState<number>(0)
  const { nome:nome_personagem } = useParams();

  // TO-DO: puxar do BD
  const personagem = (nome_personagem == "angelo" ? angelo : null)


  return (
    <main className="
      flex flex-col items-center gap-15
      h-full min-h-[120vh] pb-50
      bg-fixed bg-cover bg-[url(/bg-feiticeiro.png)]
    ">
      
      <Abas atual={aba} funcao={setAba} lista_abas={lista_abas}/>

      {(()=>{
        if (personagem === null)
          return <h1 className="text-xl bg-gray-200 text-gray-700 rounded-lg py-2 px-5">Personagem não encontrado</h1>

        switch (aba) {
          case 0:
          default:
            return null
        }
      })()}

    </main>
  );
}
