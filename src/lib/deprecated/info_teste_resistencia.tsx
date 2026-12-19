// import { bônus_treinamento, calcular_nivel_por_xp, modificador_atributo, multiplicador_treinamento, TRs_atributos, TRs_nomes } from "@/src/lib/FM/funcoes_personagem";
// import { Informativo } from "../informativo";
// import { Dices } from "lucide-react";
// import type { PersonagemFMCompleto } from "@/src/server/api/routers/personagemFM";
// import type { Atributo, NomeTeste } from "@prisma/client";

// type InfoTesteResistenciaProps = {
//     nome:string,
//     personagem:PersonagemFMCompleto
// }

// export function InfoTesteResistencia({nome, personagem}:InfoTesteResistenciaProps) {

//     const nível = calcular_nivel_por_xp(personagem.xp)

//     // Chaves
//     const chave_TR = nome as NomeTeste
//     const chave_atributo = TRs_atributos[nome as keyof typeof TRs_atributos] as Atributo
    
//     // Modificador de atributo
//     const base_atributo = personagem[chave_atributo]
//     const lista_bonus_atributo = personagem.lista_bonus.filter((bonus)=>(bonus.tipo == chave_atributo))

//     const modificador_atributo_base = modificador_atributo(base_atributo, lista_bonus_atributo)

//     // Bônus de Treinamento
//     const treinamento = personagem.testes.find((bonus)=>(bonus.nome == chave_TR))?.treinamento ?? "destreinado"
//     const multiplicador_bonus_treinamento = multiplicador_treinamento(treinamento)
//     const soma_treinamento = Math.trunc(multiplicador_bonus_treinamento * bônus_treinamento(nível))

//     // Bônus extras do TR
//     const lista_bônus_TR = personagem.lista_bonus.filter((bônus)=>(bônus.teste == chave_TR))
//     let total_bônus_extras_TR = 0
//     lista_bônus_TR.forEach((bônus_TR)=>{total_bônus_extras_TR += bônus_TR.valor})


//     // Cálculo final e texto do informativo
//     const bônus_total_TR = modificador_atributo_base + Math.trunc(nível/2) + soma_treinamento + total_bônus_extras_TR

//     let texto_rolagem =   `1d20 + ${bônus_total_TR}`
//                             + `\n\n1d20`
//                             + `\n+ ${modificador_atributo_base} (Mod. ${chave_atributo})`
//                             + `\n+ ${Math.trunc(nível/2)} (Metade do nível)`
//                             + `\n+ ${soma_treinamento} (${multiplicador_bonus_treinamento} x Bônus de Treinamento)`
//     lista_bônus_TR.forEach((bônus)=>{texto_rolagem += `\n+ ${bônus.valor} (${bônus.fonte})`})

//     // Deixar primeira letra maiscula
//     const texto_TR = TRs_nomes[chave_TR as keyof typeof TRs_nomes]

//     return (
//         <h2 className="text-lg flex gap-1">
//             <Informativo texto={texto_rolagem} icone={<Dices/>}/>
//             <b>{texto_TR}: </b>
//             {treinamento}
//         </h2>
//     )
// }