import { Informativo } from "../informativo";
import { ScanSearch } from "lucide-react";
import { calcular_nivel_por_xp, modificador_atributo } from "@/src/lib/FM/funcoes_personagem";
import type { PersonagemFMCompleto } from "@/src/server/api/routers/personagemFM";

type InfoPEProps = {
    personagem: PersonagemFMCompleto
}

export function InfoPE({personagem}:InfoPEProps) {

    // Apelidos
    const sabedoria_base = personagem.sabedoria
    const lista_bônus_sabedoria = personagem.lista_bonus.filter((bonus)=>(bonus.tipo == "sabedoria"))
    const lista_bônus_pemax = personagem.lista_bonus.filter((bonus)=>(bonus.tipo == "pe_max"))
    const nível = calcular_nivel_por_xp(personagem.xp)

    //calcular modificador de sabedoria
    const modificador_sabedoria = modificador_atributo(sabedoria_base, lista_bônus_sabedoria)

    // calcular bônus pe total
    let bônus_pe = 0
    lista_bônus_pemax.forEach((bônus)=>{bônus_pe += bônus.valor})

    // gerar texto do informativo
    let texto_info =    `${nível} niveis, +6 por nível (Base Especialização)`
                        + `\n+ ${modificador_sabedoria} (mod. sabedoria)`
    lista_bônus_pemax.forEach((bônus)=>{texto_info += `\n${bônus.valor < 0 ? "-" : "+"} ${Math.abs(bônus.valor)} (${bônus.fonte})`})
    texto_info += `\n= (${nível} x 6) + ${modificador_sabedoria}`
    lista_bônus_pemax.forEach((bônus)=>{texto_info += ` ${bônus.valor < 0 ? "-" : "+"} ${Math.abs(bônus.valor)}`})

    // calcular pe max
    const pe_max = (nível )*6 + modificador_sabedoria + bônus_pe
    texto_info += `\n= ${pe_max}`
    
    
    return (
        <div className="flex flex-col min-[800px]:items-end">
            <h2 className="text-lg flex gap-1 items-center">
                <b>PE: </b>
                {personagem.pe_atual} / {pe_max}
                <Informativo texto={texto_info} icone={<ScanSearch color="#777777"/>}/>
            </h2>
            <h2 className="text-lg flex gap-1 items-center">
                <b>PE Temp.: </b>
                {personagem.pe_temp}
                <Informativo texto=":)" icone={<ScanSearch color="#77777700"/>}/>
            </h2>
        </div>
    )
}