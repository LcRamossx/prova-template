import { test, expect } from '@playwright/test';

const MEU_RM   = '241435-24163'
const BASE_URL = 'https://prova.carvalho.cc';

test('submissão completa da prova', async ({ browser }) => {
  const context = await browser.newContext({
    extraHTTPHeaders: { 'x-exam-student-id': MEU_RM },
  });
  const page = await context.newPage();

  await page.goto(BASE_URL);

  // Dry-run banner should NOT appear
  await expect(page.locator('#dry-run-banner')).not.toBeVisible();

  // escreva o teste a partir daqui

  await page.getByLabel('Número de Matrícula').fill('241435-24163');

  await page.getByLabel('Nome Completo').fill('Eliakim dos Santos Guimarães e Lucas Eduardo de Freitas Ramos');

  await page.getByLabel('URL do Repositório').fill('https://github.com/LcRamossx/prova-template');

  await page.getByRole('button', { name: 'Iniciar Prova' }).click();

  await page.pause()

  await page.getByLabel('Porque acompanha o comportamento do app depois que ele está em produção').check();

  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.pause()

  await page.getByLabel('Porque o expect repete a checagem até passar ou o tempo acabar').check();

  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.pause()

  await page.getByLabel('Teste exploratório').check();

  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.pause()

  await page.getByLabel('Diretor de Tecnologia').check();

  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.pause()

  await page.getByLabel('Escrever o teste antes do código que vai fazê-lo passar').check();

  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.pause()

  await page.getByLabel('Confere o resultado com o expect').check();

  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.pause()

  await page.getByLabel('Teste unitário').check();

  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.pause()

  await page.getByLabel('Escopo dos testes, critérios de sucesso, dependências e riscos').check();

  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.pause()

  await page.getByLabel('Porque cupons com data de validade só podem ser testados manualmente').check();

  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.pause()

  await page.getByLabel('Teste exploratório').check();

  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.pause()

  await page.getByLabel('A quantidade de testes que o projeto deve ter').check();

  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.pause()

  await page.getByLabel('Os dois escrevem código, planejam o software e testam').check();

  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.pause()

  await page.getByLabel('Testar pelo comportamento, sem olhar o código por dentro').check();

  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.pause()

  await page.getByLabel('O subtotal deveria ser 200, porque o limite é R$ 200').check();

  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.pause()

  await page.getByLabel('Simula um usuário real clicando nas telas do navegador, do início ao fim').check();

  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.pause()

  await page.getByLabel('Porque o seletor CSS só funciona no Chromium, e não no Firefox ou WebKit').check();

  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.pause()

  await page.getByLabel('Testes end-to-end').check();

  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.pause()

  await page.getByLabel('Um único caso de teste com várias asserções').check();

  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.pause()

  await page.getByLabel('formatCurrency(cents), que só formata o valor em reais').check();

  await page.getByRole('button', { name: 'Enviar' }).click();

  await page.pause()


  


  


  


  


  


  

  

  // Confirmar envio
  // Remover o comentário quando terminar de escrever o código
  // await expect(page.getByRole('heading', { name: 'Prova enviada!' })).toBeVisible();
});
