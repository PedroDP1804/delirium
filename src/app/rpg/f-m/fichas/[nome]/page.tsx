"use client"
import { AbaPrincipal } from "../_components/aba_principal";
import { useState } from "react";
import { AbaTécnica } from "../_components/aba_tecnica";
import { AbaHabilidades } from "../_components/aba_habilidades";
import { AbaAptidões } from "../_components/aba_aptidoes";
import { AbaTestesEPerícias } from "../_components/aba_testes_pericias";
import { AbaInventário } from "../_components/aba_inventario";
import { Abas } from "../../../_components/abas";
import { useParams } from "next/navigation";
import { api } from "@/src/trpc/react";
import type { PersonagemFMCompleto } from "@/src/server/api/routers/personagemFM";

const lista_abas = [
  {
      texto: "Principal",
      indice: 0,
  },
  {
      texto: "Técnica",
      indice: 1,
  },
  {
      texto: "Habilidades",
      indice: 2,
  },
  {
      texto: "Aptidões",
      indice: 3,
  },
  {
      texto: "Testes & Perícias",
      indice: 4,
  },
  {
      texto: "Inventário",
      indice: 5,
  },
]

export default function Home() {

  const [aba, setAba] = useState<number>(0)
  const { nome:chave_personagem } = useParams();

  const {data, isLoading, error} = api.personagemFM.get.useQuery({chave: chave_personagem as string})
  const personagem = data as PersonagemFMCompleto
  // const personagem = (nome_personagem == "kiaro" ? kiaro : null)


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
        else if (isLoading)
          return <h1 className="text-xl bg-gray-200 text-gray-700 rounded-lg py-2 px-5">Carregando...</h1>
        else if (error)
          return <><h1 className="text-xl bg-gray-200 text-gray-700 rounded-lg py-2 px-5">Erro:</h1><h2>{error.message}</h2></>


        switch (aba) {
          case 0:
            return <AbaPrincipal personagem={personagem}/>
          case 1:
            return <AbaTécnica personagem={personagem}/>
          case 2:
            return <AbaHabilidades personagem={personagem}/>
          case 3:
            return <AbaAptidões personagem={personagem}/>
          case 4:
            return <AbaTestesEPerícias personagem={personagem}/>
          case 5:
            return <AbaInventário personagem={personagem}/>
          default:
            return null
        }
      })()}

    </main>
  );
}
