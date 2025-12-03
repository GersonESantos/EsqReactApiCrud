# O que é a pasta `.github`?

A pasta `.github` é uma pasta especial usada pelo **GitHub** para configurar automações e padrões para o seu repositório. O Git (o sistema de versão) em si não liga para ela, mas o site GitHub sim.

Ela serve principalmente para 3 coisas:

1.  **GitHub Actions (`.github/workflows`)**:
    *   É aqui que ficam as "receitas" de automação.
    *   Exemplo: "Toda vez que eu der um `push`, rode os testes automaticamente" ou "Quando eu criar uma release, faça o deploy do site".

2.  **Templates de Issues e PRs (`.github/ISSUE_TEMPLATE`)**:
    *   Você pode criar formulários padrão para quando alguém for abrir uma "Issue" (relatar um bug) ou um "Pull Request" no seu projeto. Isso ajuda a manter a organização.

3.  **Dependabot (`.github/dependabot.yml`)**:
    *   Configura um robô que avisa quando uma biblioteca do seu projeto está desatualizada ou com falha de segurança.

---

**Para o nosso projeto agora:**
Não precisamos dela neste momento, pois vamos rodar tudo localmente na sua máquina. Mas é bom saber que ela existe para quando você quiser colocar seu projeto no ar ou trabalhar em equipe!
