import type { Prisma } from "@prisma/client";
import { z } from "zod";

import {
  createTRPCRouter,
  protectedProcedure,
  publicProcedure,
} from "~/server/api/trpc";

export const personagem_completo_include = {
  tecnica_feiticos: true,
  aptidoes: true,
  inventario: true,
  habilidades: true,
  resistencias: true,
  lista_bonus: true,
  testes: true,
} satisfies Prisma.PersonagemFMInclude;
export type PersonagemFMCompleto = Prisma.PersonagemFMGetPayload<{
  include: typeof personagem_completo_include;
}>;


export const personagemFMRouter = createTRPCRouter({

  // create: publicProcedure
  //   .input(z.object({ name: z.string().min(1) }))
  //   .mutation(async ({ ctx, input }) => {
  //     return ctx.db.post.create({
  //       data: {
  //         name: input.name,
  //         createdBy: { connect: { id: ctx.session.user.id } },
  //       },
  //     });
  //   }),

  get: publicProcedure
    .input(z.object({ chave: z.string().min(1) }))
    .query(async ({ ctx, input }) => {
      const personagem = await ctx.db.personagemFM.findUnique({
        where: {chave: input.chave},
        relationLoadStrategy: "join",
        include: personagem_completo_include
      });

      return personagem as PersonagemFMCompleto
    }),

  listar_personagens: publicProcedure
    .query(async ({ ctx }) => {
      return await ctx.db.personagemFM.findMany({select:{nome:true, chave:true}})
    }),

});
