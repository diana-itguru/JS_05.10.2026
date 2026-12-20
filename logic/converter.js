const cp = document.querySelector('#cp');
const wz_cash = document.querySelector('#wz_cash');
const essence = document.querySelector('#essence');
const tokens = document.querySelector('#tokens');
const credits = document.querySelector('#credits');

function converter(element, type) {
  element.oninput = async () => {
    const response = await fetch('../logic/converter.json');
    const data = await response.json();
    if (element.value === '') {
      cp.value = '';
      wz_cash.value = '';
      essence.value = '';
      tokens.value = '';
      credits.value = '';
      return;
    }
    const baseCp = Number(element.value) * data[type];
    if (type !== 'cp') cp.value = (baseCp / data.cp).toFixed(2);
    if (type !== 'wz_cash') wz_cash.value = (baseCp / data.wz_cash).toFixed(2);
    if (type !== 'essence') essence.value = (baseCp / data.essence).toFixed(2);
    if (type !== 'tokens') tokens.value = (baseCp / data.tokens).toFixed(2);
    if (type !== 'credits') credits.value = (baseCp / data.credits).toFixed(2);
  };
}

converter(cp, 'cp');
converter(wz_cash, 'wz_cash');
converter(essence, 'essence');
converter(tokens, 'tokens');
converter(credits, 'credits');