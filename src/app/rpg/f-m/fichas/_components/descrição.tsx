import type { Personagem } from "@/src/lib/FM/personagem";
import Image from "next/image";


export function CardDescrição({personagem}:{personagem:Personagem}) {

    return (
        <div className="poligono1 h-max bg-black p-0.5 w-[90vw] max-w-300 max-[800px]:max-w-[500px] overflow-hidden relative">
        <div className="bg-white poligono1 h-full w-full">

            {/* Header */}
            <div className="min-h-24 border-b border-gray-500 pt-8">
                <h1 className="pl-5 pr-3 pb-3 font-jujutsu-titulo text-4xl">
                    Descrição
                </h1>
            </div>

            {/* Aparência */}
            <div className="pt-5 pb-6 pl-3 pr-[10%] border-b border-gray-500">

                <h1 className="pl-3 font-jujutsu-titulo text-2xl">
                    Aparência
                </h1>

                {/* Texto */}
                <p className="font-jujutsu whitespace-pre-wrap">
                    {personagem.descrição.aparência}
                </p>

                {/* Imagens */}
                <div className="flex justify-around mt-5">
                    {personagem.descrição.imagens.adicionais.map((imagem, index)=>(
                        <Image key={index} src={imagem} alt={`imagem ${index+1} personagem`} width={150} height={150}/>
                    ))}
                </div>

            </div>


            {/* Personalidade */}
            <div className="pt-5 pb-6 pl-3 pr-[10%] border-b border-gray-500">

                <h1 className="pl-3 font-jujutsu-titulo text-2xl">
                    Personalidade
                </h1>

                {/* Texto */}
                <p className="font-jujutsu whitespace-pre-wrap">
                    {personagem.descrição.personalidade}
                </p>

            </div>


            {/* Passado */}
            <div className="pt-5 pb-6 pl-3 pr-[10%] border-b border-gray-500">

                <h1 className="pl-3 font-jujutsu-titulo text-2xl">
                    Passado
                </h1>

                {/* Texto */}
                <p className="font-jujutsu whitespace-pre-wrap">
                    {personagem.descrição.passado}
                </p>

            </div>


            {/* Domínio Inato */}
            <div className="pt-5 pb-6 pl-3 pr-[10%] border-b border-gray-500">

                <h1 className="pl-3 font-jujutsu-titulo text-2xl">
                    Domínio Inato
                </h1>

                {/* Texto */}
                <p className="font-jujutsu whitespace-pre-wrap">
                    {personagem.descrição.domínio_inato}
                </p>

            </div>


            {/* Outros */}
            <div className="pt-5 pb-6 pl-3 pr-[10%] border-b border-gray-500">

                <h1 className="pl-3 font-jujutsu-titulo text-2xl">
                    Outros
                </h1>

                <p className="font-jujutsu whitespace-pre-wrap">
                    {personagem.descrição.outros}
                </p>

            </div>

        </div>
        </div>
    )
}