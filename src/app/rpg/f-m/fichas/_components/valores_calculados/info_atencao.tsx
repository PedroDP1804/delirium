import { Informativo } from "../informativo";
import { ScanSearch } from "lucide-react";
import { bônus_treinamento, calcular_nivel_por_xp, modificador_atributo, multiplicador_treinamento } from "@/src/lib/FM/funcoes_personagem";
import type { PersonagemFMCompleto } from "@/src/server/api/routers/personagemFM";

type InfoAtençãoProps = {
    personagem: PersonagemFMCompleto
}

export function InfoAtenção({personagem}:InfoAtençãoProps) {

    const nivel = calcular_nivel_por_xp(personagem.xp)

    // Calcular bônus total na pericia Percepção
    let total_bônus_percepção = modificador_atributo(personagem.sabedoria, personagem.lista_bonus.filter((bonus)=>(bonus.tipo == "sabedoria")))
    total_bônus_percepção += Math.trunc(nivel/2)

    // somar bônus de treinamento se treinado
    const multiplicador_bonus_treinamento = multiplicador_treinamento(personagem.testes.find((teste)=>(teste.nome == "percepcao"))?.treinamento ?? "destreinado")
    total_bônus_percepção += Math.trunc(bônus_treinamento(nivel) * multiplicador_bonus_treinamento)

    // somar os bônus extra em percepção
    const lista_bônus_percepção = personagem.lista_bonus.filter((bonus)=>(bonus.teste == "percepcao"))
    lista_bônus_percepção.forEach((bônus)=>{total_bônus_percepção += bônus.valor})
    
    // somar os bônus extra em atenção
    const lista_bônus_atenção = personagem.lista_bonus.filter((bonus)=>(bonus.tipo == "atencao"))
    let bônus_atenção = 0
    lista_bônus_atenção.forEach((bônus)=>{bônus_atenção += bônus.valor})

    // gerar texto do informativo
    let texto_info = `10\n+ ${total_bônus_percepção} (Bônus Percepção)`
    lista_bônus_atenção.forEach((bônus)=>{texto_info += `\n+ ${bônus.valor} (${bônus.fonte})`})

    // calcular atenção
    const atenção = 10 + total_bônus_percepção + bônus_atenção
    texto_info += `\n= ${atenção}`
    
    return (
            <h2 className="text-lg flex gap-1 items-center">
                <b>Atenção: </b>
                {atenção}
                <Informativo texto={texto_info} icone={<ScanSearch color="#777777"/>}/>
            </h2>
    )
}