import type { PersonagemFMCompleto } from "@/src/server/api/routers/personagemFM";
import { SeçãoAtaques } from "./valores_calculados/secao_ataques";
import { perícias_nomes, TRs_nomes } from "@/src/lib/FM/funcoes_personagem";
import { InfoTeste } from "./valores_calculados/info_teste";


export function AbaTestesEPerícias({personagem}:{personagem:PersonagemFMCompleto}) {

    return (
        <section className="flex flex-col items-center">

            <div className="poligono1 h-max w-[90vw] max-w-300 max-[730px]:max-w-[500px] bg-black p-0.5 overflow-hidden relative">
            <div className="bg-white poligono1 h-full">

                {/* Header */}
                <div className="h-24 border-b border-gray-500 pt-8">
                    <h1 className="pl-5 font-jujutsu-titulo text-4xl">
                        Testes & Perícias
                    </h1>
                </div>

                {/* Perícias */}
                <div className="pt-5 pb-6 pl-3 pr-[10%] border-b border-gray-500">

                    <h1 className="pl-3 font-jujutsu-titulo text-3xl">
                        Perícias
                    </h1>

                    <div className="flex gap-8 mix-[730px]:gap-20 mt-2 pl-5 max-[730px]:flex-col">

                        {/* Perícias 1 a 10 */}
                        <ul className="flex flex-col gap-0">
                            {Object.keys(perícias_nomes).slice(0, 10).map((pericia, index)=>(
                                <InfoTeste key={index} chave={pericia} personagem={personagem}/>
                            ))}
                        </ul>

                        {/* Perícias 11 a 20 */}
                        <ul className="flex flex-col gap-0">
                            {Object.keys(perícias_nomes).slice(10, 20).map((pericia, index)=>(
                                <InfoTeste key={index} chave={pericia} personagem={personagem}/>
                            ))}
                        </ul>

                    </div>

                </div>


                {/* Testes de Resistência */}
                <div className="pt-5 pb-6 pl-3 pr-[10%] border-b border-gray-500">

                    <h1 className="pl-3 font-jujutsu-titulo text-3xl">
                        Testes de Resistência
                    </h1>

                    <div className="mt-2 pl-5">

                        {/* Testes de Resistência 1 a 10 */}
                        <ul className="flex flex-col gap-0">
                            {Object.keys(TRs_nomes).map((teste_resistencia, index)=>(
                                <InfoTeste key={index} chave={teste_resistencia} personagem={personagem}/>
                            ))}
                        </ul>


                    </div>

                </div>


                {/* Ataques */}
                <div className="pt-5 pb-6 pl-3 pr-[10%] border-b border-gray-500">

                    <h1 className="pl-3 font-jujutsu-titulo text-3xl">
                        Jogadas de Ataque
                    </h1>

                    <SeçãoAtaques personagem={personagem}/>

                </div>

            </div>
            </div>

        </section>
    )
}