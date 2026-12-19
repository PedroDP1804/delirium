import { Atributo, type Bonus, type Treinamento } from "@prisma/client";

export function calcular_nivel_por_xp(xp: number) {
    let nivel = 1
    let xp_prox_nivel = 1000
    while (xp >= xp_prox_nivel) {
        xp -= xp_prox_nivel
        nivel += 1
        xp_prox_nivel += 1000
    }
    return nivel
}

export function nome_atributo(atributo:Atributo) {
    switch (atributo) {
        case "forca":
            return "Força"
        case "destreza":
            return "Destreza"
        case "constituicao":
            return "Constituição"
        case "inteligencia":
            return "Inteligência"
        case "sabedoria":
            return "Sabedoria"
        case "presenca":
            return "Presença"
    }
}

// Calcula o bônus de treinamento com base no nível
export function bônus_treinamento(nivel:number):number {
    if (nivel < 5) return 2;
    if (nivel < 9) return 3;
    if (nivel < 13) return 4;
    if (nivel < 17) return 5;
    return 6
}

// Calcula o modificador de um atributo
export function modificador_atributo(base_atributo:number, lista_bônus:Bonus[]):number {
    let total_atributo = base_atributo
    lista_bônus.forEach((bônus)=>{total_atributo += bônus.valor})
    return Math.trunc(total_atributo/2) - 5
}

// Calcula o multiplicador do bônus de uma perícia/TR com base no treinamento
export function multiplicador_treinamento(treinamento:Treinamento):number {
    switch (treinamento) {
        case "destreinado":
            return 0
        case "treinado":
            return 1
        case "mestre":
            return 1.5
    }
}

export const perícias_nomes = {
    acrobacia: "Acrobacia",
    atletismo: "Atletismo",
    direcao: "Direção",
    enganacao: "Enganação",
    feiticaria: "Feitiçaria",
    furtividade: "Furtividade",
    historia: "História",
    intimidacao: "Intimidação",
    intuicao: "Intuição",
    investigacao: "Investigação",
    medicina: "Medicina",
    ocultismo: "Ocultismo",
    oficio: "Ofício",
    percepcao: "Percepção",
    performance: "Performance",
    persuasao: "Persuasão",
    prestidigitacao: "Prestidigitação",
    sobrevivencia: "Sobrevivência",
    tecnologia: "Tecnologia",
    teologia: "Teologia"
}

export const perícias_atributos = {
    acrobacia: Atributo.destreza,
    atletismo: Atributo.forca,
    direcao: Atributo.sabedoria,
    enganacao: Atributo.presenca,
    feiticaria: Atributo.inteligencia,
    furtividade: Atributo.destreza,
    historia: Atributo.inteligencia,
    intimidacao: Atributo.presenca,
    intuicao: Atributo.sabedoria,
    investigacao: Atributo.inteligencia,
    medicina: Atributo.sabedoria,
    ocultismo: Atributo.sabedoria,
    oficio: Atributo.inteligencia,
    percepcao: Atributo.sabedoria,
    performance: Atributo.presenca,
    persuasao: Atributo.presenca,
    prestidigitacao: Atributo.destreza,
    sobrevivencia: Atributo.sabedoria,
    tecnologia: Atributo.inteligencia,
    teologia: Atributo.inteligencia,
}

export const TRs_atributos = {
    astucia: "inteligencia",
    fortitude: "constituicao",
    integridade: "constituicao",
    reflexos: "destreza",
    vontade: "sabedoria",
}

export const TRs_nomes = {
    astucia: "Astúcia",
    fortitude: "Fortitude",
    integridade: "Integridade",
    reflexos: "Reflexos",
    vontade: "Vontade",
}