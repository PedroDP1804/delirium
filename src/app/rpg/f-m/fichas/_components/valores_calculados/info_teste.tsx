import { bônus_treinamento, calcular_nivel_por_xp, modificador_atributo, multiplicador_treinamento, perícias_atributos, perícias_nomes, TRs_atributos, TRs_nomes } from "@/src/lib/FM/funcoes_personagem";
import { Informativo } from "../informativo";
import { Dices } from "lucide-react";
import type { PersonagemFMCompleto } from "@/src/server/api/routers/personagemFM";
import type { Atributo, NomeTeste } from "@prisma/client";

type InfoTesteProps = {
    chave:string,
    personagem:PersonagemFMCompleto
}

export function InfoTeste({chave, personagem}:InfoTesteProps) {

    const nível = calcular_nivel_por_xp(personagem.xp)

    // Chaves
    const chave_atributo = (
        perícias_atributos[chave as keyof typeof perícias_atributos]
        ?? TRs_atributos[chave as keyof typeof TRs_atributos]
    ) as Atributo
    const chave_teste = chave as NomeTeste

    // Modificador de atributo
    const base_atributo = personagem[chave_atributo]
    const lista_bonus_atributo = personagem.lista_bonus.filter((bonus)=>(bonus.tipo == chave_atributo))

    const modificador_atributo_base = modificador_atributo(base_atributo, lista_bonus_atributo)

    // Bônus de Treinamento
    const treinamento = personagem.testes.find((bonus)=>(bonus.nome == chave_teste))?.treinamento ?? "destreinado"
    const multiplicador_bonus_treinamento = multiplicador_treinamento(treinamento)
    const soma_treinamento = Math.trunc(multiplicador_bonus_treinamento * bônus_treinamento(nível))

    // Bônus extras da perícia
    const lista_bônus_teste = personagem.lista_bonus.filter((bônus_teste)=>(bônus_teste.teste == chave_teste))
    let total_bônus_extras_teste = 0
    lista_bônus_teste.forEach((bônus_teste)=>{total_bônus_extras_teste += bônus_teste.valor})


    // Cálculo final e texto do informativo
    const bônus_total_teste = modificador_atributo_base + Math.trunc(nível/2) + soma_treinamento + total_bônus_extras_teste

    let texto_rolagem =   `1d20 + ${bônus_total_teste}`
                            + `\n\n1d20`
                            + `\n+ ${modificador_atributo_base} (Mod. ${chave_atributo})`
                            + `\n+ ${Math.trunc(nível/2)} (Metade do nível)`
                            + `\n+ ${soma_treinamento} (${multiplicador_bonus_treinamento} x Bônus de Treinamento)`
    lista_bônus_teste.forEach((bônus)=>{texto_rolagem += `\n+ ${bônus.valor} (${bônus.fonte})`})

    // Nome do teste
    const texto_teste = perícias_nomes[chave as keyof typeof perícias_nomes] ?? TRs_nomes[chave as keyof typeof TRs_nomes]

    return (
        <h2 className="text-lg flex gap-1">
            <Informativo texto={texto_rolagem} icone={<Dices/>}/>
            <b>{texto_teste}: </b>
            {treinamento[0]?.toLocaleUpperCase() + treinamento.slice(1)}
        </h2>
    )
}