const local_2b33ef2d = "/img/";
const local_1e13ac15 = new Set([
  "yt3.ggpht.com",
  "yt3.googleusercontent.com",
  "i.ytimg.com",
]);
const local_00610d3e = [96, 176, 256, 512, 1080];
function fn_11c54e6a(arg) {
  if (!/^https:\/\//.test(arg)) {
    return null;
  }
  let local = new URL(arg);
  if (local.host === "wsrv.nl") {
    const local = local.searchParams.get("url");
    if (!local) {
      return null;
    }
    local = new URL(/^https?:\/\//.test(local) ? local : `https://${local}`);
  }
  if (local_1e13ac15.has(local.host)) {
    return local;
  }
  return null;
}
const symbol_002 = (arg) => (arg) => {
  const local = arg.currentTarget;
  if (!(!arg || local.dataset.retried)) {
    local.dataset.retried = "1";
    local.src = arg;
  }
};
function symbol_001(arg, arg_2) {
  if (!arg) {
    return arg;
  }
  const local = fn_11c54e6a(arg);
  if (!local) {
    return arg;
  }
  const local_2 =
    local_00610d3e.find((arg) => arg >= arg_2) ?? local_00610d3e.at(-1);
  return `${local_2b33ef2d}${local.host}${local.pathname}?w=${local_2}&v=2`;
}
export const local_a018de48 =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='1961'%20height='460'%20viewBox='130%20118%201961%20460'%3e%3ctitle%3eYATZ%3c/title%3e%3cg%20fill='%23fff'%3e%3cpath%20id='letter-Y'%20fill-rule='evenodd'%20d='M130%20129%20L375%20129%20C328%20140%20306%20156%20330%20181%20L475%20334%20L586%20193%20C610%20162%20603%20145%20567%20129%20L765%20129%20C707%20146%20663%20163%20633%20202%20L513%20356%20C501%20371.4%20500%20397%20500%20430%20L500%20502%20C500%20543%20525%20560%20576%20578%20L336%20578%20C387%20560%20412%20543%20412%20502%20L412%20426%20C412%20393%20401%20373%20381%20350%20L243%20190%20C217%20159%20178%20141%20130%20129%20Z'/%3e%3cpath%20id='letter-A'%20fill-rule='evenodd'%20d='M908%20118%20L1088.78%20505%20C1108.87%20548%201145%20563%201198%20578%20L971%20578%20C1003%20559%201015.37%20544%20998.34%20504%20L961.31%20417%20L805.42%20417%20L760.99%20505%20C739.28%20548%20765%20560%20814%20578%20L608%20578%20C661%20561%20694.46%20541%20720.71%20489%20L908%20118%20Z%20M890.01%20249.45%20L821.57%20385%20L947.7%20385%20Z'/%3e%3cpath%20id='letter-T'%20fill-rule='evenodd'%20d='M1116%20125%20C1130%20134%201146%20136%201174%20136%20L1518%20136%20C1546%20136%201562%20134%201576%20125%20L1592%20247%20C1566%20205%201530%20172%201497%20172%20L1390%20172%20L1390%20502%20C1390%20543%201415%20560%201466%20578%20L1226%20578%20C1277%20560%201302%20543%201302%20502%20L1302%20172%20L1195%20172%20C1162%20172%201126%20205%201100%20247%20L1116%20125%20Z'/%3e%3cpath%20id='letter-Z'%20fill-rule='evenodd'%20d='M1651%20125%20C1665%20134%201681%20136%201709%20136%20L2082.86%20136%20L1728.75%20540%20L1914%20540%20C2006%20540%202045%20511%202091%20438%20L2073%20578%20L1593%20578%20L1950.71%20172%20L1730%20172%20C1697%20172%201661%20205%201635%20247%20L1651%20125%20Z'/%3e%3c/g%3e%3c/svg%3e";
export { symbol_001, symbol_002 };
