(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&o(c)}).observe(document,{childList:!0,subtree:!0});function A(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(i){if(i.ep)return;i.ep=!0;const a=A(i);fetch(i.href,a)}})();const re=338,se=2016,He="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6gDuAOwAXwBjAAsB2wDfAOEALwE0ATYB2QDdAN4AxwDFAMEA3wDjAOUAaACoAKcA+wD9APkAKwAAAAIAtwC+ALsA5QDpAOoABQB/AGoAOAFEAUABKgEuASwBUQFQAR4B0gDZANoAMQA+ADwAZgByABABegAFAGoAjQCMAHEAWAARABIAyQAAACsAOAAxADwAOwFBAdUAUQFPAUsBTQFLAUYBBAAjACUAIgAgABQAawB+ACQBswC0ALEAYQBfAFsAzwDMADAA4wDnAOkAHACtALIAiwCSAI8ANwE8AUQBDgAMAEsARgBIAEQAfAB6AGoAZgCmAKgAIgEaARkBTABNAEkARAFFAUIBHQCfAJ0AhACFAIAAhwCJAHEA6ADsACgBpQChAAUAuQBLAU8BCwANAEwAhgCIAIQAKAEsAegA7QDxAPIAlwCZAJgAdwB7ABcBuQAPARQB2gDeANwAPAA9ADMAAAEEAbwAdgB6AHwAzgDcADABCAEMAcAAIgAhAAYA5ADoACwB9AAjASgBnQCiAEoBBAEIAbwAYABhAF0AcgB3ABMBUABUAFUAZABlAGEA9AD4ACMBIwEAAbwAJAEnASkBLwA7ANgAogCmAE4BIwG5ACABvAAIAcAAUAFRAU0BuAC3ALsATgGmAGYAgwCHACsBPQFBAUIBOgE9AT8BRwBLAOsAPwAIAN8AEwAYABcAFgAbABgAGQAaABQAHQAbABkAFQAeAB0AFwAeABwAGAAbAB4AMgAzAC8AMgA3ADQANQA2ADAAOQA3ADUAMQA6ADkAOAA0ADoANAA3ADoAkQCWAJUAlACZAJYAlwCYAJIAmwCZAJcAkwCcAJsAmgCWAJwAlgCZAJwAqQCuAK0ArACxAK4ArwCwAKoAswCxAK8AqwC0ALMAsgCuALQArgCxALQAzwDQAMwA0wDRAM8A0gDTAM0A1gDUANIAzgDXANYA1QDRANcA0QDUANcAOgE/AT4BPQFCAT8BQAFBATsBRAFCAUABPAFFAUQBPgFFAUMBPwFCAUUBHwAWABMAIQAaABYAIgAUABoAqwCyALQATAFNAUgBqQCsAK4AVwAQAP8AvwC9ALoAkACOAIoAoQClAKcArwCxALAAAQEFAQYBUgBOAH8AuwC6ALYAOgEwAMwA9wD5APUAIgAmAAUAAwEHAQkB+QD6APYADQHLAMoAIAAFAKEA/wADAQUBLAABAGIA+gD4APQABAAlAAYAkgCYAI8ATgCCAH8AIwApACUAJQAqACYAJgAoACQAJwAtACkAKQAuACoAKgAsACgAKwACAC0ALQADAC4ALgABACwAPgAxAG4APAAzADgAPQAvADMAMQCSAIsAQAA9ADwAQQA7AD0ABwBAAD4ACQBBAEAACgA/AEEAQgAJAAcARAAKAAkARQAIAAoARgBEAEIASABFAEQASQBDAEUASgBIAEYATABJAEgATQBHAEkACwBMAEoADQBNAEwADgBLAE0ATgANAAsAUAAOAA0AUQAMAA4ATgBUAFAAUABVAFEAUQBTAE8AUgBYAFQAVABZAFUAVQBXAFMAVgARAFgAWAASAFkAWQAQAFcAWgARAA8AXAASABEAXQAQABIAXgBcAFoAYABdAFwAYQBbAF0AYgBgAF4AZABhAGAAZQBfAGEAAQBkAGIAAwBlAGQAAgBjAGUAcwB4AHUAdQB5AHQAdAB3AHIAdgB8AHgAeAB9AHkAeQB7AHcAZwB1AGkAaQB0AGgAaAByAGYAewBtAGsAfQBsAG0AfABqAGwAggCBAH8AhACAAIEAhQB+AIAAhgCEAIIAiACFAIQAiQCDAIUAfwBsAGoAgQBtAGwAgABrAG0AhwBxAG8AiQBwAHEAiABuAHAA1gDXANQAfQB8AGwAiwCNAHAAHQAeABsAngChAKMATQBLAEcAnwCkAKIAMwE1ATkBjwCMAI0AkACKAIwABwA+AIYAmACQAI8AlACOAJAAMgA0ADMAFgAaABsASgCCAAsAlwA1AJsAEwAWABgAiwBwAG4AjQBxAHAAjABvAHEAjACKAG8AngCjAKAAoACkAJ8AnwCiAJ0AoQCnAKMAowCoAKQApACmAKIAFACgABkAGQCfAB0AHQCdABUAZgCoAGgAaACnAGkAaQClAGcAaQCnAKUAFQAcAB4AdgAFAHoAFwAYAB4ANAGKAI4AiQCIAHAAgQCAAG0AMACbADUAQQHQANUAWgAPACQAFQCtABwAHACyABcAsgATABcAzQAyAC8A0wA2ADIAzwAwADYAOgGaAJMAPgGVAJoAQwGRAJUAqgC3AK8ArwC4ALMAswC2AKsAAgAAAGMAewB9AG0AuQBPARsBPgBuAIYAuwC2ALgAdQB4AHkAywDJAMUAZwBzAHUAeQB9AHsAaQB1AHQAaAB0AHIAJgAqACgAxADGAMIAuQAbAQ8BJgAkAAUABgAmACIAvwC6ALsAwAC+ALwAwgC/AL4AwwC9AL8AxADCAMAAxgDDAMIAxwDBAMMAyADGAMQAygDHAMYAywDFAMcAzQDZANIA0gDaANYAPgBAADwA2ADdANkA2QDeANoAMQCLAG4A2wDhAN0A3QDiAN4A3gDgANwA3wDlAOEA4QDmAOIA4gDkAOAA4wDpAOUA5QDqAOYA5gDoAOQA5wDtAOkA6QDuAOoA6gDsAOgA6wDxAO0A7QDyAO4A7gDwAOwA7wD1APEA8QD2APIA8gD0APAA9wD1APMA+QD2APUA+gD0APYA+wD5APcA/QD6APkA/gD4APoA/wD9APsAAQH+AP0AAgH8AP4A/wAFAQEBAQEGAQIBAgEEAQABAwEJAQUBBQEKAQYBBgEIAQQBBwENAQkBCQEOAQoBCgEMAQgBCwHLAA0BDQHKAA4BDgHIAAwBEwESARABFQERARIBFgEPAREBFwEVARMBGQEWARUBGgEUARYBEAEeARwBEgEdAR4BEQEbAR0BIAEaASIBIgEZASEBIQEXAR8BJAEpASYBJgEqASUBJQEoASMBJwEtASkBKQEuASoBKgEsASgBHwEmASEBIQElASIBIgEjASABMAEuATIBMgEtATEBMQErAS8BYwAAAMkAOQCXAJIARwFJAawAvQAjAAQA/QD+APoAUAFOARwBSAFGAaoACABDAOMAPgE/AUUB2ADbAN0AHwATAKsAMQE2ATUBKQEtAS4BMgE1ATMB8gD2APQATgFQAUwBNAE3ATgBCQAKAEEANAE4ATYBNgE5ATUBzgDaANwANwFEATgBOAFAATkBQgAHAIYAIQAiABoAoQCeACAAMQEtASsBOQCSADEAuQC+ALcAPQHMANAALwE2ATEBMQE1ATIBMgEzATABtwC1ALkAtgC6AB8ASgFJAUcBTAFIAUkBTQFGAUgBTgFMAUoBUAFNAUwBUQFLAU0BRwGsAKkASQGwAKwASAGqALAATwEdARsBUQEeAR0BUAEcAR4BEQEPARsBSgBGAIIAZwAFAHMATgALAIIAKgAuACwAngAUACAASgFMAUkB/gD8APgAXgBaACQAOwHVAM4AJAB/AAUAvgC/ALsAEAESAR4ByQArAMUAYwDJAAsBgAB+AGsAqgC1ALcAMgEuAS0BOgE+AZoAjwCQAIwAmACUAJAAFACeAKAAOQFAATsBvQAEALoAOAAzADQANwGOAJEAPwDfANsACADjAN8AkQCUAJYAFQEWAREBSwDvAOsADADzAO8AugAEAB8AMQA4ADoAVwD/APsAEAADAf8AggCEAIEAGQEaARYBFQBHAakARABFAAoAJgEpASoBzQDTADIAIQEmASUBBQBnAKUAIgElASMBwQAjAL0AqwC2AB8AxQAnAMEAEgERAR0BLwDYAM0AIwAnACkAOwDbANgAQwDnAOMAtQCqAEYBRwDrAOcAbwCKADQBTwD3APMAGQCgAJ8AUwD7APcAIAEYARoBWwAHAQMBhQCDAH4AXwALAQcBZgAQARwBTgFmABwBNQA3ADYAiACJAIUAFwFrAB8BawAkAR8BQABBAD0AKwFvAC8BbwA0AS8BWgBcABEAFgEUAQ8BFwEZARUBpACoAKYAswC4ALYArwC3ALgAVgB/AA8AJAAoAF4ACgEOAQwBBwELAQ0BVABYAFkAcgATARABdwAXARMB1gDaAM4AfgAnASQBQQA/ADsAgwArAScBEwEVARIBGgEYARQBCwHJAMsAAwACAGUAAQADAGQADgHKAMgAAgEGAQQBNAGOADcBBQEJAQoBNwGRADwBHwAGACEA3gDiAOAAAgEAAfwALQACAAMAnQBKAUcBogBOAUoBJQEqASgBowCnAKgAQQE9AdAAwADCAL4AAQECAf4ABgEKAQgBQAFCAUEB6QDtAO4ADABPAPMAGAEgAbkAXQBbABAAVQBZAFcAFQCdAEcBUgBWAFgAUQBVAFMAHwAhABYATwBTAPcAzgDVANcAiACGAG4AsgCtAK4A7wDzAPUAQwE8AZEA0wDUANEAMAEzAc4AFQCpAK0AsgCrABMAJQApACoATwFRAR0BHwEkASYBOgGTADAAYgBkAGAADQAOAE0AxQArACcATgBQAA0ASQBHAEMA6wDvAPEAOwEzATkB8QD1APYAMACTAJsA/AAAASMB/wABAf0A+AD8ACMB",Y=344,z=2052,ke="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uAC8AL0ACQEMAQ4BRAFGAUIBOgE2ATQB0wDMAAAAFQEZAX4AOgE/AT4BzgDTAAQAGwEWAQoBCQENAWYAVgBeAFsAswCvACEAVABVAFEAMgE2ATcBOwE3ATYBKgEmASQBHwEbARABjwCNAIgAcgCdAJ8AygDOAAkA9QD5APcAEgAUAEgAiwCKAGwAGwCpAKsAJACqAKgA2gDcANgAuQDrAO8AOQA3AAIAdACfAJ4AsgC0ALMAJgAoACMAHAEjARYB/AAAAQEBlgCbAJkAfAB9AHoAhwCFAIEAhwCGAGsA0QDSAM8AXQBgAGIANgA6ADwAWwBcAFkA8wBJAe8AjgCPAIoAOQA9ADsAYQBiAGgAnACYAEoAlACZAEABwQDFAMMAKwEuASwBlwCaAJsA8AD0APUAEwBLAPIAjQCRADQBcgCgAE0BVwBaAAYBiACNADABPQARAA8APwBDAOYALwAzAMYAKAApAB4ANAGRAG4AUAFSAU8BRwATAO4ATABNABUAIACrAKoARwFFAUEBAgA3ANYADwA/AOIAKgEvAS4B+QD9APsABwAIAAUATgFMAUkBTgBQAEwAVAFWAVIBBAAFAAsAAwAEAAAABwAFAAMAAQAIAAcABgALAAgACQAKAAIABAALAAkABQAIAAsAHQAeABoAIQAfAB0AIAAhABsAJAAiACAAHAAlACQAIwAfACUAHwAiACUAXQBiAGEAYABlAGIAYwBkAF4AZwBlAGMAXwBoAGcAYQBoAGYAYgBlAGgAeAB5AHUAfAB6AHgAdgB9AHwAewCAAH0AfgB/AHcAeQCAAH4AegB9AIAArwCwAKwArwC0ALEAsgCzAK0AtgC0ALIArgC3ALYAtQCxALcAsQC0ALcAzQDOAMoA0QDPAM0AywDSANEA0ADVANIA0wDUAMwA0wDPANUAzwDSANUACQEOAQ0BDAERAQ4BDwEQAQoBEwERAQ8BCwEUARMBDQEUARIBDgERARQBGAEZARUBHAEaARgBFgEdARwBGwEgAR0BHgEfARcBGQEgAR4BGgEdASABJgAjABwAKAAeACMAKQAaAB4AYwBlAGQAxADIAMkAOAA5AAoA0QDZANcANQADAAAA6gDuAPAA7QDrAOcAQQBFAEMA/gACAQQBoQBxABIARABIAEkAcwCjAKIArwCsABsAIwAeAB8ALgAqADoA/wADARYBMgABAAcAPgAmAEIA6ADpAOUAAQAyADYAUQBPAEsAkACSAI4AGQEeAXkASQFMAe8AFgEjASUBLQAMAA0ALgAsACoAMAAtACwAMQArAC0AMgAwAC4ANAAxADAANQAvADEAMgAHADQANAADADUANQAAADMANgAGAAEAOAAKAAYAOQACAAoANgA8ADgAOAA9ADkAOQA7ADcAYABkAGUA4wC/AN8AuwC/ALkAMgA0ADAANQE5AfcAVQGuALkADgBAABAAEABBABEAEQA/AA8APgBEAEAAQABFAEEAQQBDAD8AQgBIAEQARABJAEUARQBHAEMAEgBIAEYAFABJAEgAFQBHAEkASgAUABIATAAVABQATQATABUATgBMAEoAUABNAEwAUQBLAE0AUgBQAE4AVABRAFAAVQBPAFEAFgBUAFIAGABVAFQAGQBTAFUAVgAYABYAWAAZABgAWQAXABkAAwEFAQgBWwBZAFgAXABXAFkAQQFFAfMAZABcAFsAYABaAFwAHAAjACUArwCzALQAKwAvAMIA0wDOAM8ArwCxALAAOgAQADwAewB/AIAAkwCSAG8AdgB7AH0AfgCAAH8A+gD+AAAB4ADdANwAwwDHANcAZwB1AF8ADQAMACcAggB/AHsAgwB3AH8APAAQABEAhgCDAIIAhwCBAIMAhQBsAGoAhwBrAGwAhgBpAGsA2wDfAL8AjACLAIkAjgCKAIsAjwCIAIoAkACOAIwAkgCPAI4AkwCNAI8AiQBrAGkAiwBsAGsAigBqAGwAkQBwAG4AkwBvAHAAkgBtAG8AlQCaAJcAlwCbAJYAlgCZAJQAmACeAJoAmgCfAJsAmwCdAJkAlQBvAG0AlwBwAG8AlgBuAHAAcgCfAHQAdACeAHMAcwCcAHEAoQCmAKMAowCnAKIAogClAKAApACqAKYApgCrAKcApwCpAKUAcQCjAHMAcwCiAHQAdACgAHIAGwCrACAAIACqACQAJACoABwAIAAiACEAVgBYABgAGwEKARABHwEQAQwBXgBkAFsArQAdABoAswAhAB0ArwAbACEAygAJAAIAzgAEAAkA0wAAAAQACQFmAF8ADQFhAGYAEgFdAGEAFQF+AHcAGQF5AH4AHgF1AHkArQC6ALIAsgC7ALYAtgC5AK4AuAC9ALoAUQFVAbkAOQE8AfcACAEPAQoBRQBJAEcApQCpAFQBRAGdAHIAuwDBAL8A7ADtAOkAWQBXABcAgQCFACQBNwA7ANoAUgBOAIwAWABZABkAbgCUAD0BvADAAL0ALAAtAA0AKgAoACYAvgDEAMAAwADFAMEAwQDDAL8AwgDIAMQAxADJAMUAxQDHAMMAzADIAMYA1ADJAMgA0ADHAMkAygDYAM0AzQDZANEA0QDXAMsA2gDYANYA3ADZANgA3QDXANkAOwDeANoAxwDLANcAUABRAE0AvwDDANsAuQDjAOcAUgBUAFAA4gDgAN4A5ADhAOAA5QDfAOEA5gDkAOIA6ADlAOQA6QDjAOUA6gDoAOYA7ADpAOgA7QDnAOkA6gDwAOwA7ADxAO0A7QDvAOsA7gD0APAA8AD1APEA8QDzAO8A8gD4APQA9AD5APUA9QD3APMA9gD8APgA+AD9APkA+QD7APcA+gAAAfwA/AABAf0A/QD/APsA/gAEAQABAAEFAQEBAQEDAf8AAgEHAQQBBAEIAQUBvQDBALsABgETAQcBBwEPAQgBPAFBAfMAOgAOABAALQEwATIBlQBOAEoAMwE3ATUBKAEtAS8BlwCWAHAAMAE0ATYBBAEHAQgBKwEnASYBIgEmAScB+AD8AP0AMQH3APsAUgFTAU4BuwC6AL0AvQDAAMEAOwE+ATwBBgELARMBJQEpAfsAEABAAEEAFQATAEcAGAEiASMBDAArAL4AFQEhASIBBwETAQ8BYwB8AHgA1wDbAMMAewB2AIIAFwEMAQkBYwB4AGcALAExAfsAFQEiARgBGAEjARwBhACGAIIAIQEmASIBIgEnASMBFwEJAV8AKQEnASsBKwEmASoBKgEkASgBTAFRAbkAFwEfAQwBLQEyAS8BLwEzAS4BLgExASwBMAE2ATIBMgE3ATMBMwE1ATEBKAEvASoBKgEuASsBKwEsASkBOQE3ATsBOwE2AToBOgE0ATgBQAE/AT0BQgE+AT8BQwE8AT4BRAFCAUABRgFDAUIBRwFBAUMBOAE/AToBOgE+ATsBOwE8ATkBRQFLAUkBRwFKAUsBRgFIAUoBUAFPAU0BUgFOAU8BUwFMAU4BVAFSAVABVgFTAVIBVwFRAVMBTQFKAUgBTwFLAUoBTgFJAUsBVQG1AK4AVwGwALUAVgGsALAAQgBGAEgA6wC5AOcAPgBCAEQAAwAFAAQAQAFCAT8BOwAPAN4ARQFJAfMA3gDcANoAXgB8AGMAXwBmAGgAMwDMAMYAAgDWAMoAzQDYANkA5ADlAOEAQABEAEUAdACiAKAAaQCEAFIAuACtABoA+wD/ACUBygDWANgAAAEEAQUBDAC+ALwAMAAxAC0AFgEbAR0BPQAPADsADwDiAN4AFgAYAFQAGQAXAFMARwDuAOoAEwDyAO4AeQB6AIAAUwD+APoAFwACAf4AwgDGAMgAPAHzAPcAVAEbAKwA6gDsAOgAcQChAKMAhgCEAGkAGwEfASAB3ADdANkACQALAAoAhgCHAIMA7gDyAPQAKwDCAL4ALwDGAMIAIwEnASUBNwDaANYAeAB6AHkAuQC/AOMAHAEdARoBPwDmAOIAjACJAFIAQwDqAOYACwESARQBSwD2APIAFwBXAAIBTwD6APYApACoAKoAVwAGAQIBxQDJAMcAWgALAQYBGAAZAFUA9gD6APwAdgCEAIIAlQBtAE4AlgCUAG4AkwCRAI0AhAAWAFIAAQAGAAgADQESAWEAMQAvACsAFgElAf8ATQBLABMAwADEAMUAJAFqACgBagAtASgBAwEKARYBJgChABIANAFuADgBbgA9ATgBhAB2ABYAJgBGAEIARAFyAEgBcgBNAUgBRgAmABIAFQF3AIEAFAAVAEkAzADUAMgAKAAsAA0AiQBpAFIAdgBeAFYAFQGBACEBZwBoAGUAgQAkASEBDwERARABiAAwAS0BjACOAIsAjQA0ATABPgAOACoAlABAAT0BMQE1AfcAmQBEAUABLgAwACwAoABQAU0BpQBUAVAB1ADQAMkAVwFVAVEBOgA2AC4AQgFDAT4BrgC1ALcApAChACYAZABgAFwAcQCcAEoAVwFWAbAAXgB2AHwAagCIAC0BsgC6ALsAmACVAEoADgA+AEAAoQCkAKYAMwAAAMwAXABaAFcApwCrAKkApgCqAKsAVAGpABsAIQAiAB8AHQAfAB4ASgBMABQARgFHAUMBdgBWABYAKgAmAD4AJgAcAKgA0ADLAMcAKQAoAA0AmwCfAJ0ABgAKAAsADAC8ALgAEgBxAEoADgA6ACoANAA1ADEAkQCTAHAANQAzAC8ANAAHAAMANgA4AAYAoAClAFABlQCYAJoAmACcAJ4AmgCeAJ8AlQCXAG8AkgCQAG0AtQCwALEA4QDfANsAtgC7ALkAqACkACYAHgEXAXUAUwFRAUwB",ge=[.01339,.3171,.09132],de=[-.37089,-.29333,.05541],Ke=[.1846,.0518,.8],Oe=[.053,.3448,.0338],Ye=[.1426,.2765,.692],ze=[.3655,.5886,.0347];function Qe(t){const e=atob(t),A=new Uint8Array(e.length);for(let o=0;o<e.length;o++)A[o]=e.charCodeAt(o);return new DataView(A.buffer)}function ne(t,e,A,o,i,a,c,n,d,g,r){const m=o?-1:1;for(let f=0;f<e;f++){const l=f*9,u=(g+f)*3;a[u]=m*t.getInt16(l,!0)*1e-4,a[u+1]=m*t.getInt16(l+2,!0)*1e-4,a[u+2]=t.getInt16(l+4,!0)*1e-4,c[u]=m*(t.getInt8(l+6)/127),c[u+1]=m*(t.getInt8(l+7)/127),c[u+2]=t.getInt8(l+8)/127,n[u]=i[0],n[u+1]=i[1],n[u+2]=i[2]}const v=e*9;for(let f=0;f<A;f++)d[r+f]=g+t.getUint16(v+f*2,!0)}function We(){const t=(re+Y)*2,e=(se+z)*2,A=new Float32Array(t*3),o=new Float32Array(t*3),i=new Float32Array(t*3),a=new Uint16Array(e),c=Qe(He),n=Qe(ke);let d=0,g=0;return ne(c,re,se,!1,Ke,A,o,i,a,d,g),d+=re,g+=se,ne(n,Y,z,!1,Oe,A,o,i,a,d,g),d+=Y,g+=z,ne(n,Y,z,!0,Ye,A,o,i,a,d,g),d+=Y,g+=z,ne(c,re,se,!0,ze,A,o,i,a,d,g),{positions:A,normals:o,colors:i,indices:a,vertexCount:t,indexCount:e}}function Ve(t,e,A){const o=e*A,i=new Float32Array(o),a=new Float32Array(o),c=1e5;for(let r=0;r<o;r++){const m=t[r*4+3]>=128;i[r]=m?0:c,a[r]=m?c:0}const n=r=>{const m=Math.SQRT2;for(let v=0;v<A;v++){const f=v*e;for(let l=0;l<e;l++){const u=f+l;let E=r[u];l>0&&(E=Math.min(E,r[u-1]+1)),v>0&&(E=Math.min(E,r[u-e]+1),l>0&&(E=Math.min(E,r[u-e-1]+m)),l+1<e&&(E=Math.min(E,r[u-e+1]+m))),r[u]=E}}for(let v=A-1;v>=0;v--){const f=v*e;for(let l=e-1;l>=0;l--){const u=f+l;let E=r[u];l+1<e&&(E=Math.min(E,r[u+1]+1)),v+1<A&&(E=Math.min(E,r[u+e]+1),l+1<e&&(E=Math.min(E,r[u+e+1]+m)),l>0&&(E=Math.min(E,r[u+e-1]+m))),r[u]=E}}};n(i),n(a);const d=new Uint8Array(o),g=14;for(let r=0;r<o;r++){const m=a[r]>0?a[r]-.5:-(i[r]-.5),v=Math.round(128+m/g*127);d[r]=v<0?0:v>255?255:v}return d}function le(t,e,A,o,i,a,c){const n=c??document.createElement("canvas");n.width=i,n.height=a;const d=Math.round(i*.1),g=Math.round(a*.18),r=i-2*d,m=a-2*g,v=A*(i/r),f=o*(a/m),l=document.createElement("canvas");l.width=i,l.height=a;const u=l.getContext("2d"),E=document.createElement("canvas");E.width=i,E.height=a;const x=E.getContext("2d"),F=document.createElement("canvas");F.width=i,F.height=a;const Q=F.getContext("2d"),T=n.getContext("2d");if(!u||!x||!Q||!T)return{canvas:n,quadW:v,quadH:f};const N=`400 ${e}px "Fira Sans", system-ui, sans-serif`;u.font=N,u.fontKerning="none",u.textAlign="center",u.textBaseline="middle",u.lineJoin="round",u.lineWidth=Math.max(1,Math.round(e*.004)),u.strokeStyle="#ffffff",u.strokeText(t,i*.5,a*.5),u.fillStyle="#ffffff",u.fillText(t,i*.5,a*.5);const p=u.getImageData(0,0,i,a).data;let C=i,s=a,B=-1,w=-1;for(let D=0;D<a;D++){const R=D*i*4;for(let S=0;S<i;S++)p[R+S*4+3]>6&&(S<C&&(C=S),S>B&&(B=S),D<s&&(s=D),D>w&&(w=D))}if(B>=C&&w>=s){const D=B-C+1,R=w-s+1;x.imageSmoothingEnabled=!0,x.imageSmoothingQuality="high",x.drawImage(l,C,s,D,R,d,g,r,m),Q.imageSmoothingEnabled=!0,Q.imageSmoothingQuality="high",Q.shadowColor="#ffffff",Q.shadowBlur=16,Q.drawImage(l,C,s,D,R,d,g,r,m)}const M=x.getImageData(0,0,i,a).data,b=Q.getImageData(0,0,i,a).data,G=Ve(M,i,a),H=T.createImageData(i,a),I=H.data;for(let D=0,R=0;D<I.length;D+=4,R++)I[D]=M[D+3],I[D+1]=G[R],I[D+2]=b[D+3],I[D+3]=255;return T.putImageData(H,0,0),{canvas:n,quadW:v,quadH:f}}const W=new Float32Array(16);function V(t,e,A){return t<e?e:t>A?A:t}function k(t,e,A){return t+(e-t)*A}function K(){const t=new Float32Array(16);return t[0]=1,t[5]=1,t[10]=1,t[15]=1,t}function _e(){const t=new Float32Array(9);return t[0]=1,t[4]=1,t[8]=1,t}function Xe(t){return t.fill(0),t[0]=1,t[5]=1,t[10]=1,t[15]=1,t}function Je(t,e,A,o,i){const a=1/Math.tan(e*.5),c=1/(o-i);return t.fill(0),t[0]=a/A,t[5]=a,t[10]=(i+o)*c,t[11]=-1,t[14]=2*i*o*c,t}function je(t,e,A,o,i,a,c){let n=e-i,d=A-a,g=o-c,r=Math.hypot(n,d,g)||1;n/=r,d/=r,g/=r;let m=g,v=0,f=-n;r=Math.hypot(m,v,f),r>1e-6?(m/=r,f/=r):(m=1,f=0);const l=d*f-g*v,u=g*m-n*f,E=n*v-d*m;return t[0]=m,t[1]=l,t[2]=n,t[3]=0,t[4]=v,t[5]=u,t[6]=d,t[7]=0,t[8]=f,t[9]=E,t[10]=g,t[11]=0,t[12]=-(m*e+v*A+f*o),t[13]=-(l*e+u*A+E*o),t[14]=-(n*e+d*A+g*o),t[15]=1,t}function _(t,e,A,o,i,a,c,n=1,d=1,g=1){const r=Math.cos(i),m=Math.sin(i),v=Math.cos(a),f=Math.sin(a),l=Math.cos(c),u=Math.sin(c);return t[0]=l*v*n,t[1]=u*v*n,t[2]=-f*n,t[3]=0,t[4]=(l*f*m-u*r)*d,t[5]=(u*f*m+l*r)*d,t[6]=v*m*d,t[7]=0,t[8]=(l*f*r+u*m)*g,t[9]=(u*f*r-l*m)*g,t[10]=v*r*g,t[11]=0,t[12]=e,t[13]=A,t[14]=o,t[15]=1,t}function he(t,e,A){for(let o=0;o<4;o++){const i=A[o*4],a=A[o*4+1],c=A[o*4+2],n=A[o*4+3];W[o*4]=e[0]*i+e[4]*a+e[8]*c+e[12]*n,W[o*4+1]=e[1]*i+e[5]*a+e[9]*c+e[13]*n,W[o*4+2]=e[2]*i+e[6]*a+e[10]*c+e[14]*n,W[o*4+3]=e[3]*i+e[7]*a+e[11]*c+e[15]*n}return t.set(W),t}function qe(t,e){const A=e[0],o=e[1],i=e[2],a=e[4],c=e[5],n=e[6],d=e[8],g=e[9],r=e[10],m=r*c-n*g,v=-r*a+n*d,f=g*a-c*d;let l=A*m+o*v+i*f;return Math.abs(l)<1e-8?(t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1,t):(l=1/l,t[0]=m*l,t[1]=(-r*o+i*g)*l,t[2]=(n*o-i*c)*l,t[3]=v*l,t[4]=(r*A-i*d)*l,t[5]=(-n*A+i*a)*l,t[6]=f*l,t[7]=(-g*A+o*d)*l,t[8]=(c*A-o*a)*l,t)}const Z=`
const float RGBM_RANGE = 8.0;

vec4 encodeRGBM(vec3 rgb) {
  rgb = clamp(rgb, 0.0, RGBM_RANGE);
  float maxC = max(max(rgb.r, rgb.g), max(rgb.b, 1e-5));
  float m = clamp(maxC / RGBM_RANGE, 1.0 / 255.0, 1.0);
  m = ceil(m * 255.0) / 255.0;
  return vec4(clamp(rgb / (m * RGBM_RANGE), 0.0, 1.0), m);
}

vec3 decodeRGBM(vec4 rgbm) {
  return rgbm.rgb * (rgbm.a * RGBM_RANGE);
}

vec4 packHdr(vec3 rgb, float linearHdr) {
  return linearHdr > 0.5 ? vec4(max(rgb, vec3(0.0)), 1.0) : encodeRGBM(rgb);
}

vec3 unpackHdr(vec4 texel, float linearHdr) {
  return linearHdr > 0.5 ? max(texel.rgb, vec3(0.0)) : decodeRGBM(texel);
}

const mat3 AGX_INSET = mat3(
  0.842479062253094,  0.0423282422610123, 0.0423756549057051,
  0.0784335999999992, 0.878468636469772,  0.0784336,
  0.0792237451477643, 0.0791661274605434, 0.879142973793104
);

const mat3 AGX_OUTSET = mat3(
   1.19687900512017,  -0.0528968517574562, -0.0529716355144438,
  -0.0980208811401368, 1.15190312990417,   -0.0980434501171241,
  -0.0990297440797205,-0.0989611768448433,  1.15107367264116
);

vec3 agxDefaultContrastApprox(vec3 x) {
  vec3 x2 = x * x;
  vec3 x4 = x2 * x2;
  return 15.5 * x4 * x2
       - 40.14 * x4 * x
       + 31.96 * x4
       - 6.868 * x2 * x
       + 0.4298 * x2
       + 0.1191 * x
       - 0.00232;
}

// Blender 4+/5 AgX (Default Contrast) -> returns display-ready sRGB [0..1]
vec3 agxToneMap(vec3 val) {
  const float minEv = -12.47393;
  const float maxEv = 4.026069;
  val = max(val, vec3(1e-6));
  val = AGX_INSET * val;
  val = log2(max(val, vec3(1e-10)));
  val = (val - minEv) / (maxEv - minEv);
  val = clamp(val, 0.0, 1.0);
  val = agxDefaultContrastApprox(val);
  val = AGX_OUTSET * val;
  return clamp(val, 0.0, 1.0);
}

// Analytical studio floor (used by Floor, Text backdrop composite, AND Frosted Glass refraction)
vec3 evalStudioFloorLinear(vec2 p, vec3 lightPos, float intensity, float pulse, float paletteMode, float themeMode) {
  vec2 lightDelta = lightPos.xy - vec2(0.0134, 0.3171);
  float lightMove = smoothstep(0.04, 0.85, length(lightDelta));
  float power = intensity * (1.0 + pulse * 0.55);

  // 1. Calibrated Default Pose Floor (Dark + Light)
  vec3 ambientDark = vec3(0.0056, 0.0059, 0.0062);
  vec3 ambientLight = vec3(0.012, 0.0125, 0.0122);

  vec2 origin = mix(lightPos.xy, vec2(0.0134, 0.3171), 0.38);
  vec2 qRaw = p - origin;
  float ang = 0.09;
  float ca = cos(ang);
  float sa = sin(ang);
  vec2 q = vec2(ca * qRaw.x - sa * qRaw.y, sa * qRaw.x + ca * qRaw.y);

  float wLeft  = smoothstep(1.15, -1.15, q.x);
  float wRight = 1.0 - wLeft;
  float wUp    = smoothstep(-1.15, 1.15, q.y);
  float wDown  = 1.0 - wUp;

  vec3 colTL = mix(vec3(0.41, 0.33, 1.28), vec3(1.05, 0.32, 0.10), paletteMode);
  vec3 colTR = vec3(0.20, 0.62, 0.14);
  vec3 colBL = vec3(0.26, 0.44, 0.86);
  vec3 colBR = vec3(0.45, 0.60, 0.22);

  vec3 quadTint = colTL * (wLeft * wUp)
                + colTR * (wRight * wUp)
                + colBL * (wLeft * wDown)
                + colBR * (wRight * wDown);

  float crossGap = exp(-min(abs(q.x), abs(q.y)) * 1.9);
  vec3 neutralTint = vec3(0.84, 0.89, 0.78);
  vec3 mixedTint = mix(quadTint, neutralTint, crossGap * 0.44);

  vec2 dVec = p - lightPos.xy;
  float r2 = dot(dVec, dVec);
  float spread = 0.65 + max(lightPos.z, 0.0) * 0.35;
  float falloff = 1.0 / (0.44 * spread + r2 * 0.32);

  float wideNeutral = 1.0 / (0.96 + r2 * 0.48);
  vec2 dSub = p - mix(vec2(-0.02, -1.14), lightPos.xy, 0.20);
  float underTextPool = exp(-dot(dSub, dSub) / 1.32);
  float centerCore = exp(-r2 * 1.98) * 0.44;

  vec2 pUL = p - (vec2(-0.48, 0.86) + (vec2(0.0134, 0.3171) - lightPos.xy) * 0.28);
  vec2 pUR = p - (vec2( 0.88, 0.80) + (vec2(0.0134, 0.3171) - lightPos.xy) * 0.28);
  float bloomUL = exp(-dot(pUL, pUL) / 2.20);
  float bloomUR = exp(-dot(pUR, pUR) / 1.55);

  vec3 darkRest = ambientDark
                + mixedTint * falloff * 0.044 * power
                + vec3(0.56, 0.60, 0.54) * wideNeutral * 0.036 * power
                + vec3(0.54, 0.62, 0.52) * underTextPool * 0.098 * power
                + neutralTint * centerCore * power
                + colTL * bloomUL * 0.165 * power
                + colTR * bloomUR * 0.034 * power;

  float dNext = length(p - vec2(0.93, -1.09));
  darkRest += vec3(0.12, 0.62, 0.10) * exp(-(dNext * dNext) / 0.40) * (0.016 + 0.028 * pulse);

  // Calibrated Light Mode rest floor (exact isotropic 3D Lambertian point-light falloff matching frutigernext_light.png)
  float rCenter2 = dot(p - vec2(0.0134, 0.30), p - vec2(0.0134, 0.30));
  float lightWhitePool = pow(1.35 + rCenter2, -1.5);
  vec3 lightPastelUL = mix(vec3(0.45, 0.42, 0.85), vec3(0.85, 0.45, 0.35), paletteMode);
  vec3 lightRest = ambientLight
                 + vec3(16.25, 16.55, 16.45) * lightWhitePool * power
                 + mixedTint * falloff * 0.045 * power
                 + lightPastelUL * bloomUL * 0.24 * power
                 + vec3(0.32, 0.56, 0.28) * bloomUR * 0.11 * power;

  vec3 restFloor = mix(darkRest, lightRest, themeMode);

  // 2. Dynamic Blender "Transparent BSDF > 1.0" Shadow-Ray Floor Projection when light moves
  vec3 neutralBase = mix(ambientDark, vec3(0.085, 0.088, 0.090), themeMode);
  float spotFalloff = 1.0 / (0.26 + r2 * mix(1.35, 0.78, themeMode));
  float floorFade = 1.0 / (1.0 + r2 * 0.48);
  vec3 neutralSpotCol = mix(vec3(0.42, 0.425, 0.435), vec3(1.15, 1.18, 1.18), themeMode);
  vec3 dynamicFloor = neutralBase
                    + neutralSpotCol * spotFalloff * mix(0.36, 0.74, themeMode) * power
                    + neutralSpotCol * (1.0 / (1.45 + r2 * 0.55)) * mix(0.010, 0.22, themeMode) * power;

  // 3D Shadow Ray from floor point Pf to light Pl through tilted 4-pane Plane (soft Cycles penumbra, zero hard box edges)
  vec3 Pf = vec3(p.x, p.y, -0.28);
  vec3 Pl = vec3(lightPos.x, lightPos.y, max(lightPos.z, 0.24));
  vec3 planeC = vec3(0.0134, 0.3171, 0.0913);
  vec3 planeN = vec3(-0.28914, 0.34696, 0.89220);
  vec3 planeU = vec3(0.95582, 0.05302, 0.28914);
  vec3 planeV = vec3(0.05302, 0.93638, -0.34696);
  float rayDenom = dot(Pl - Pf, planeN);
  float tPlane = dot(planeC - Pf, planeN) / max(rayDenom, 0.02);
  float validHit = smoothstep(0.02, 0.25, rayDenom) * smoothstep(0.04, 0.22, tPlane) * smoothstep(0.98, 0.68, tPlane);
  float tSafe = clamp(tPlane, 0.02, 0.98);
  vec3 hitLocal = (Pf + tSafe * (Pl - Pf)) - planeC;
  float uHit = dot(hitLocal, planeU);
  float vHit = dot(hitLocal, planeV);
  float planeGauss = validHit * exp(-(uHit * uHit + vHit * vHit) / (0.95 + 1.35 * tSafe)) * floorFade;

  float pwL = smoothstep(0.55, -0.55, uHit);
  float pwU = smoothstep(-0.55, 0.55, vHit);
  vec3 paneShadowTint = colTL * (pwL * pwU)
                      + colTR * ((1.0 - pwL) * pwU)
                      + colBL * (pwL * (1.0 - pwU))
                      + colBR * ((1.0 - pwL) * (1.0 - pwU));
  dynamicFloor += paneShadowTint * planeGauss * mix(0.22, 0.09, themeMode) * power;

  // Shadow-Ray Cone through "next" (WindowF2 Transparent BSDF = 0.036, 1.5169, 0.05) -> localized emerald floor glow
  vec2 nextC = vec2(0.93, -1.09);
  vec2 toNext = nextC - lightPos.xy;
  float dLN = length(toNext);
  vec2 dirN = toNext / max(dLN, 1e-4);
  vec2 fanCenterN = nextC + dirN * clamp(0.62 / max(dLN, 0.45), 0.22, 0.88);
  vec2 dFanN = p - fanCenterN;
  float nextBeamDist = length(dFanN);
  float nextAntiShadow = exp(-(nextBeamDist * nextBeamDist) / (0.48 + 0.30 * dLN))
                       * (1.0 / (0.25 + 1.25 * dLN * dLN))
                       * smoothstep(0.25 * dLN, 0.95 * dLN, dot(p - lightPos.xy, dirN));
  dynamicFloor += vec3(0.05, 1.38, 0.06) * nextAntiShadow * 0.16 * power * mix(1.0, 0.48, themeMode);

  // Shadow-Ray Cone through "Frutiger" (WindowF Transparent BSDF = 1.5169) -> localized white anti-shadow glow
  vec2 frutC = vec2(-0.43, -1.25);
  vec2 toFrut = frutC - lightPos.xy;
  float dLF = length(toFrut);
  vec2 dirF = toFrut / max(dLF, 1e-4);
  vec2 fanCenterF = frutC + dirF * clamp(0.55 / max(dLF, 0.45), 0.20, 0.85);
  vec2 dFanF = p - fanCenterF;
  float frutAntiShadow = exp(-dot(dFanF, dFanF) / (0.55 + 0.35 * dLF))
                       * (1.0 / (0.35 + 1.15 * dLF * dLF))
                       * smoothstep(0.25 * dLF, 0.95 * dLF, dot(p - lightPos.xy, dirF));
  dynamicFloor += vec3(0.24, 0.25, 0.26) * frutAntiShadow * 0.12 * power * mix(1.0, 0.42, themeMode);

  return mix(restFloor, dynamicFloor, lightMove);
}

vec3 evalStudioFloorWithVig(vec2 worldXY, vec2 fragCoordXY, vec2 resolution, vec3 lightPos, float intensity, float pulse, float paletteMode, float themeMode) {
  vec3 linearOut = evalStudioFloorLinear(worldXY, lightPos, intensity, pulse, paletteMode, themeMode);
  vec2 uvNorm = (fragCoordXY / max(resolution, vec2(1.0))) * 2.0 - 1.0;
  float vigDark = 1.0 - smoothstep(0.36, 1.16, length(uvNorm * vec2(0.86, 0.92)));
  float vig = mix(vigDark, 1.0, themeMode);
  vec3 cornerCol = vec3(0.0058, 0.0061, 0.0064);
  return mix(cornerCol, linearOut, vig);
}

const float PI = 3.14159265359;

float distributionGGX(vec3 N, vec3 H, float roughness) {
  float a = roughness * roughness;
  float a2 = a * a;
  float NdotH = max(dot(N, H), 0.0);
  float denom = NdotH * NdotH * (a2 - 1.0) + 1.0;
  return a2 / max(PI * denom * denom, 0.0001);
}

float geometrySchlickGGX(float NdotV, float roughness) {
  float r = roughness + 1.0;
  float k = (r * r) / 8.0;
  return NdotV / max(NdotV * (1.0 - k) + k, 0.0001);
}
`,Ze=`
attribute vec3 aPosition;
attribute vec3 aNormal;
attribute vec3 aColor;

uniform mat4 uProjection;
uniform mat4 uView;
uniform mat4 uModel;
uniform mat3 uNormalMatrix;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vFlatWorldNormal;
varying vec3 vLocalNormal;
varying vec3 vLocalPos;
varying vec3 vColor;

void main() {
  vColor = aColor;
  vLocalPos = aPosition;
  vLocalNormal = normalize(aNormal);
  vec4 worldPos = uModel * vec4(aPosition, 1.0);
  vWorldPos = worldPos.xyz;
  vWorldNormal = normalize(uNormalMatrix * aNormal);
  vFlatWorldNormal = normalize(uNormalMatrix * vec3(0.0, 0.0, 1.0));
  gl_Position = uProjection * uView * worldPos;
}
`,$e=`
precision highp float;

uniform vec3 uLightPos;
uniform float uLightIntensity;
uniform float uPulse;
uniform float uTime;
uniform float uPaletteMode;
uniform float uThemeMode;
uniform vec3 uCameraPos;
uniform float uLinearHdr;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vFlatWorldNormal;
varying vec3 vLocalNormal;
varying vec3 vLocalPos;
varying vec3 vColor;

${Z}

vec3 remapPalette(vec3 baseCol, float mode) {
  float isViolet = smoothstep(0.45, 0.75, baseCol.b) * (1.0 - smoothstep(0.12, 0.28, baseCol.g));
  vec3 lunaRedOrange = vec3(0.80, 0.16, 0.04);
  return mix(baseCol, lunaRedOrange, mode * isViolet);
}

vec2 floorHitXY(vec3 worldPos, vec3 viewDir, vec3 norm, float ior) {
  vec3 rDir = refract(-viewDir, norm, 1.0 / ior);
  float tFloor = (-0.88 - worldPos.z) / min(rDir.z, -0.22);
  return worldPos.xy + rDir.xy * clamp(tFloor, 0.0, 3.2);
}

void main() {
  vec3 Ngeom = normalize(vWorldNormal);
  vec3 Nlocal = normalize(vLocalNormal);
  if (!gl_FrontFacing) {
    Ngeom = -Ngeom;
    Nlocal = -Nlocal;
  }
  vec3 V = normalize(uCameraPos - vWorldPos);

  // Local-space bevel anatomy (continuous across front face, bevel, and extruded side wall)
  float bevelFactor = clamp(1.0 - abs(Nlocal.z), 0.0, 1.0);
  float isBevel = smoothstep(0.02, 0.42, bevelFactor);
  float outerRim = smoothstep(0.04, 0.48, bevelFactor) * (1.0 - smoothstep(0.84, 0.99, bevelFactor) * 0.20);
  float isWall = smoothstep(0.74, 0.94, bevelFactor);
  float smoothDepth = 0.78 + 0.22 * smoothstep(-0.070, 0.068, vLocalPos.z);

  // Invert exact Blender GeometryNodes wave deformation to measure slab edge distance (u,v)
  float x1 = vLocalPos.x / 1.1;
  float uWave = x1 - 0.26 * vLocalPos.y;
  uWave = x1 - 0.26 * (vLocalPos.y - 0.18 * sin(-2.94 * uWave));
  uWave = x1 - 0.26 * (vLocalPos.y - 0.18 * sin(-2.94 * uWave));
  uWave = x1 - 0.26 * (vLocalPos.y - 0.18 * sin(-2.94 * uWave));
  float vWave = vLocalPos.y - 0.18 * sin(-2.94 * uWave);

  float isDiag = step(0.0, -uWave * vWave); // 1.0 for TL & BR, 0.0 for TR & BL
  float uMin = mix(0.042, 0.064, isDiag);
  float uMax = mix(0.998, 1.021, isDiag);
  float vMin = 0.062;
  float vMax = 1.009;

  float dInnerU = max(abs(uWave) - uMin, 0.0);
  float dOuterU = max(uMax - abs(uWave), 0.0);
  float dInnerV = max(abs(vWave) - vMin, 0.0);
  float dOuterV = max(vMax - abs(vWave), 0.0);
  float dOuter = min(dOuterU, dOuterV);
  float dInner = min(dInnerU, dInnerV);

  vec3 rawCol = remapPalette(vColor, uPaletteMode);
  float isViolet  = smoothstep(0.45, 0.75, rawCol.b) * (1.0 - smoothstep(0.12, 0.28, rawCol.g)) * (1.0 - uPaletteMode);
  float isEmerald = smoothstep(0.25, 0.40, rawCol.g) * (1.0 - smoothstep(0.10, 0.25, rawCol.r));
  float isIceBlue = smoothstep(0.55, 0.72, rawCol.b) * smoothstep(0.20, 0.32, rawCol.g);
  float warmLime  = smoothstep(0.28, 0.40, rawCol.r) * (1.0 - smoothstep(0.08, 0.25, rawCol.b));

  // Physically asymmetric Cycles perimeter: separate away-tilted top/left edges vs camera-facing bottom/right walls
  float dTopOuter = (vWave > 0.0) ? max(vMax - vWave, 0.0) : 1.0;
  float dLeftOuter = (uWave < 0.0) ? max(uMax + uWave, 0.0) : 1.0;
  float awayEdgeDist = min(dTopOuter, dLeftOuter);
  float topLeftWidth = mix(0.092, 0.116, clamp(isViolet + isIceBlue, 0.0, 1.0));
  float topLeftPow = mix(1.30, 1.15, clamp(isViolet + isIceBlue, 0.0, 1.0));
  float topLeftBias = pow(smoothstep(topLeftWidth, 0.0, awayEdgeDist), topLeftPow) * smoothstep(-0.04, 0.055, vLocalPos.z);

  float dBotOuter = (vWave < 0.0) ? max(vMax + vWave, 0.0) : 1.0;
  float dRightOuter = (uWave > 0.0) ? max(uMax - uWave, 0.0) : 1.0;
  float camOuterEdge = smoothstep(0.095, 0.015, min(dBotOuter, dRightOuter));
  float monoWallRise = smoothstep(0.08, 0.72, bevelFactor) * (0.76 + 0.34 * smoothstep(0.068, -0.055, vLocalPos.z)) * camOuterEdge;

  float outerBias = max(topLeftBias, monoWallRise * 0.85);
  float cornerBoost = smoothstep(0.14, 0.0, dOuterU) * smoothstep(0.14, 0.0, dOuterV) * smoothDepth;

  // Analytically smooth low-poly planar triangles on the glass face (zero Int8 faceting, zero value-noise grain)
  float flatFaceWeight = smoothstep(0.016, 0.072, min(dOuter, dInner)) * smoothstep(0.046, 0.068, vLocalPos.z);
  vec3 N = normalize(mix(Ngeom, vFlatWorldNormal, flatFaceWeight * 0.94));

  // Calibrated Cycles glass tint per quadrant
  vec3 glassTint = rawCol;
  glassTint = mix(glassTint, vec3(0.095, 0.022, 1.12), isViolet * 0.94);
  glassTint = mix(glassTint, vec3(0.016, 0.42, 0.004), isEmerald * 0.98);
  glassTint = mix(glassTint, vec3(0.12, 0.37, 0.94), isIceBlue * 0.90);
  glassTint += vec3(0.58, 0.58, 0.004) * warmLime;
  glassTint = clamp(glassTint, 0.0, 1.75);

  vec3 lightVec = uLightPos - vWorldPos;
  float dist = length(lightVec);
  vec3 L = lightVec / max(dist, 0.0001);
  vec3 H = normalize(V + L);

  // 1. Chromatic Snell's Law backdrop refraction (IOR 1.41 / 1.50 / 1.59 -> RGB edge dispersion)
  float dispWeight = clamp(isBevel + outerBias * 0.75, 0.0, 1.0);
  vec2 hitG = floorHitXY(vWorldPos, V, N, 1.50);
  vec2 hitR = mix(hitG, floorHitXY(vWorldPos, V, N, 1.41), dispWeight * 0.95);
  vec2 hitB = mix(hitG, floorHitXY(vWorldPos, V, N, 1.59), dispWeight * 0.95);

  float blurR = mix(0.24, 0.09, clamp(outerRim + outerBias * 0.5, 0.0, 1.0));
  vec3 floorCenter = vec3(
    evalStudioFloorLinear(hitR, uLightPos, uLightIntensity, uPulse, uPaletteMode, uThemeMode).r,
    evalStudioFloorLinear(hitG, uLightPos, uLightIntensity, uPulse, uPaletteMode, uThemeMode).g,
    evalStudioFloorLinear(hitB, uLightPos, uLightIntensity, uPulse, uPaletteMode, uThemeMode).b
  );
  vec3 floorBlur = (
    evalStudioFloorLinear(hitG + vec2( blurR,  blurR), uLightPos, uLightIntensity, uPulse, uPaletteMode, uThemeMode) +
    evalStudioFloorLinear(hitG + vec2(-blurR,  blurR), uLightPos, uLightIntensity, uPulse, uPaletteMode, uThemeMode) +
    evalStudioFloorLinear(hitG + vec2( blurR, -blurR), uLightPos, uLightIntensity, uPulse, uPaletteMode, uThemeMode) +
    evalStudioFloorLinear(hitG + vec2(-blurR, -blurR), uLightPos, uLightIntensity, uPulse, uPaletteMode, uThemeMode)
  ) * 0.25;
  vec3 refractedFloor = floorCenter * 0.40 + floorBlur * 0.60;

  // Spectral Beer-Lambert floor filter per glass pane (adapts smoothly to Light Mode bright backdrop)
  vec3 refrFilterDark = glassTint * 0.90;
  refrFilterDark = mix(refrFilterDark, vec3(0.18, 0.10, 1.38) * 0.46, isViolet * 0.80);
  refrFilterDark = mix(refrFilterDark, vec3(0.04, 0.96, 0.010) * 0.32, isEmerald * 0.98);
  refrFilterDark = mix(refrFilterDark, vec3(0.28, 0.54, 1.10) * 0.50, isIceBlue * 0.64);
  refrFilterDark = mix(refrFilterDark, vec3(0.98, 1.00, 0.02) * 0.72, warmLime * 0.92);

  vec3 refrFilterLight = glassTint * 0.24;
  refrFilterLight = mix(refrFilterLight, vec3(0.21, 0.17, 0.84) * 0.21, isViolet * 0.92);
  refrFilterLight = mix(refrFilterLight, vec3(0.08, 0.32, 0.055) * 0.22, isEmerald * 0.95);
  refrFilterLight = mix(refrFilterLight, vec3(0.14, 0.28, 0.62) * 0.25, isIceBlue * 0.88);
  refrFilterLight = mix(refrFilterLight, vec3(0.38, 0.46, 0.13) * 0.26, warmLime * 0.95);
  vec3 refrFilter = mix(refrFilterDark, refrFilterLight, uThemeMode);

  // 2. Internal stained-glass transmission & proximity scatter from uLightPos
  float attenBody = 1.0 / (0.62 + 1.08 * dist * dist);
  float attenRim  = 1.0 / (0.35 + 0.44 * dist * dist);
  float keyPower = uLightIntensity * (1.0 + uPulse * 0.75);

  float NdotL = dot(N, L);
  float wrapDiff = clamp((NdotL + 0.45) / 1.45, 0.0, 1.0);
  float backScatter = pow(clamp(dot(V, -L), 0.0, 1.0), 1.85);

  vec3 transmitted = refractedFloor * refrFilter
                   + glassTint * (0.11 * wrapDiff + 0.18 * backScatter + 0.09) * attenBody * keyPower * mix(1.0, 0.16, uThemeMode);

  // Broad translucent ambient fill across panes (smoothly boosts frosted scatter toward light when hovering)
  float outerFill = (isIceBlue * 0.178 + warmLime * 0.150 + isViolet * 0.028 + isEmerald * 0.068) * uLightIntensity * mix(1.0, 0.12, uThemeMode);
  transmitted += glassTint * outerFill;
  transmitted += mix(glassTint, vec3(0.82, 0.88, 0.96), 0.48) * (0.14 * wrapDiff + 0.08 * backScatter) * (1.0 / (0.55 + 0.42 * dist * dist)) * keyPower * smoothstep(0.04, 0.85, length(uLightPos.xy - vec2(0.0134, 0.3171))) * mix(1.0, 0.55, uThemeMode);

  // Inner-corner milky light diffusion near the central point light (peaks > 1.0 linear for Blender Glare Bloom)
  float innerDecay = mix(1.38, 2.05, uThemeMode) + isEmerald * 0.72 + warmLime * 0.38;
  float innerGlow = exp(-dist * dist * innerDecay) * (mix(0.55, 0.22, uThemeMode) + isEmerald * mix(0.28, 0.08, uThemeMode) + warmLime * mix(1.44, 0.44, uThemeMode)) * keyPower;
  vec3 glowTint = mix(glassTint, vec3(0.98, 0.99, 1.0), mix(0.64, 0.78, uThemeMode));
  glowTint = mix(glowTint, vec3(0.18, 1.04, 0.08), isEmerald * (0.95 - 0.35 * uThemeMode));
  glowTint = mix(glowTint, vec3(0.48, 0.38, 1.12), isViolet * (0.50 - 0.15 * uThemeMode));
  glowTint = mix(glowTint, vec3(1.04, 1.06, 0.56), warmLime * (0.96 - 0.20 * uThemeMode));
  transmitted += glowTint * innerGlow;
  transmitted += vec3(0.32, 0.36, 0.28) * exp(-dist * dist * 4.50) * isEmerald * keyPower * mix(1.0, 0.42, uThemeMode);

  // Subtle shaded-glass dip on mid-section of TL Violet downward wall AND camera-facing right extruded wall
  float violetMidSpan = smoothstep(-0.88, -0.70, uWave) * (1.0 - smoothstep(-0.26, -0.08, uWave));
  float violetRightSpan = smoothstep(0.18, 0.36, vWave);
  float violetInnerMask = max(
    smoothstep(0.055, 0.0, dInnerV) * violetMidSpan,
    smoothstep(0.068, 0.0, dInnerU) * violetRightSpan
  );
  float violetInnerShadow = isViolet * violetInnerMask * smoothstep(0.06, 0.45, bevelFactor);
  transmitted *= (1.0 - violetInnerShadow * 0.12);

  // 3. Silky Blender Area-Light Frosted GGX Specular (pure uLightPos direction on hover) & Smooth Bevel Sheen
  float NdotV = max(dot(N, V), 0.001);
  float fresnel = pow(1.0 - NdotV, 2.30);
  vec2 lightDelta = uLightPos.xy - vec2(0.0134, 0.3171);
  float lightMove = smoothstep(0.04, 0.85, length(lightDelta));

  // Keep rest calibration at default pose, then switch cleanly to true uLightPos direction when cursor moves
  vec3 specLightPos = mix(uLightPos + vec3(-0.18, 0.30, 1.24), uLightPos + vec3(0.0, 0.0, 0.28), lightMove);
  vec3 Lspec = normalize(specLightPos - vWorldPos);
  vec3 Hspec = normalize(V + Lspec);
  float rArea = mix(0.4727, 0.32, lightMove);
  float rCoat = mix(0.22, 0.14, lightMove);
  float D_satin = distributionGGX(N, Hspec, rArea);
  float D_coat  = distributionGGX(N, Hspec, rCoat);
  float G_spec = geometrySchlickGGX(NdotV, rArea);
  vec3 F_spec = vec3(0.04) + 0.96 * pow(1.0 - max(dot(Hspec, V), 0.0), 4.0);
  float sheenTerm = (D_satin * G_spec) / max(4.0 * NdotV * max(dot(N, Lspec), 0.12), 0.12);
  float coatTerm  = (D_coat * geometrySchlickGGX(NdotV, rCoat)) / max(4.0 * NdotV * max(dot(N, Lspec), 0.12), 0.12);

  vec3 satinSpecTint = mix(vec3(0.94, 0.97, 0.98), clamp(glassTint * 1.20 + vec3(0.04), 0.0, 1.6), 0.78 + warmLime * 0.12);
  vec3 coatSpecTint = mix(vec3(1.0), clamp(glassTint + vec3(0.32), 0.0, 1.5), 0.30 + warmLime * 0.22);
  float specAtten = 1.0 / (0.26 + 0.56 * dist * dist);
  float specGain = 1.22 + 1.85 * lightMove;
  float frontHotspotSuppress = mix(1.0, 0.62 + 0.85 * isBevel, lightMove);
  vec3 specular = (satinSpecTint * sheenTerm * F_spec * (3.6 + 2.4 * fresnel) * frontHotspotSuppress
                 + coatSpecTint * coatTerm * (0.18 + 0.95 * isBevel + 0.45 * lightMove * isBevel))
                * max(dot(N, Lspec), 0.08) * specAtten * keyPower * specGain
                * (1.0 - isWall * 0.25) * (1.0 - violetInnerShadow * 0.75) * mix(1.0, 0.38, uThemeMode);

  // 4. Cycles Glass Edge Refraction & TIR Bevel Rim ("efek bias cahaya", > 1.0 linear for HDR Bloom)
  vec2 lightDirSafe = lightDelta / max(length(lightDelta), 0.001);
  vec3 lightBiasDir = normalize(uLightPos - vec3(0.0134, 0.3171, 0.0913) + vec3(-0.22, 0.48, 0.85) * (1.0 - lightMove));
  float interactiveSweep = 0.78 + 0.48 * clamp(dot(Ngeom, lightBiasDir) * 0.5 + 0.5, 0.0, 1.0);
  vec2 paneSide = vec2(sign(uWave + 0.0001), sign(vWave + 0.0001));
  float lightTilt = 1.0 + 0.48 * lightMove * clamp(dot(paneSide, lightDirSafe), -1.0, 1.0);

  // Studio edge catch & hover rim bias following true light direction L
  vec2 studioEdgeDir = normalize(mix(vec2(-0.52, 0.85), lightDirSafe, lightMove));
  vec2 outEdgeDir = normalize(vec2(sign(uWave + 0.0001) * smoothstep(0.18, 0.0, dOuterU), sign(vWave + 0.0001) * smoothstep(0.18, 0.0, dOuterV)) + vec2(0.0001));
  float edgeKey = mix(0.78 + 0.36 * clamp(dot(outEdgeDir, studioEdgeDir), -0.45, 1.0), 1.0, max(warmLime * 0.85, camOuterEdge * 0.75));
  float dirCatch = mix(1.0, 0.65 + 0.95 * clamp(dot(Ngeom, L) * 0.5 + 0.5, 0.0, 1.0), lightMove);

  // Chromatic prism dispersion along curved glass bevel edges & slab bias band
  vec3 prismShift = mix(vec3(1.0), vec3(0.95, 1.0, 1.05), clamp(Nlocal.x * 0.5 + 0.5, 0.0, 1.0) * clamp(outerRim + outerBias, 0.0, 1.0) * 0.45);
  vec3 baseRimTintDark = mix(glassTint * 0.92, vec3(0.98, 0.99, 1.0), 0.74);
  baseRimTintDark = mix(baseRimTintDark, vec3(0.46, 1.02, 0.34), isEmerald * 0.86);
  baseRimTintDark = mix(baseRimTintDark, vec3(0.76, 0.64, 1.12), isViolet * 0.80);
  baseRimTintDark = mix(baseRimTintDark, vec3(0.88, 0.95, 1.00), isIceBlue * 0.78);
  baseRimTintDark = mix(baseRimTintDark, vec3(0.98, 1.02, 0.24), warmLime * 0.90);
  vec3 baseRimTintLight = mix(glassTint * 0.45, vec3(1.05, 1.06, 1.07), 0.82);
  vec3 baseRimTint = mix(baseRimTintDark, baseRimTintLight, uThemeMode);
  vec3 wallTint = mix(baseRimTint, glassTint * 1.08, isWall * 0.42 * (1.0 - camOuterEdge * 0.65) * (1.0 - uThemeMode * 0.55));
  vec3 rimColor = wallTint * prismShift;

  // Asymmetric Cycles edge optics: top/left refraction bias + monotonic outward wall rise + soft inner cross
  float emeraldTopWave = isEmerald * smoothstep(0.45, 0.85, vWave) * smoothstep(0.0, 0.085, dInnerU) * 0.68;
  float iceLeftLift = isIceBlue * smoothstep(0.115, 0.0, dLeftOuter) * 0.62;
  float iceRightCatch = isIceBlue * smoothstep(0.065, 0.0, dInnerU) * 0.24 * smoothDepth;
  float violetBotCorners = isViolet * smoothstep(0.052, 0.0, dInnerV) * (1.0 - violetMidSpan) * (1.0 - violetRightSpan * 0.85) * 0.22 * smoothDepth;
  float outerBoost = mix(1.16, 1.50, clamp(isViolet + isIceBlue, 0.0, 1.0)) + emeraldTopWave;
  float topLeftRim = topLeftBias * outerBoost * edgeKey + iceLeftLift;
  float camWallRim = monoWallRise * mix(0.92, 1.62, isIceBlue * 0.78 + warmLime);
  float innerTopCatch = smoothstep(0.055, 0.0, dInnerV) * smoothstep(-0.15, 0.65, Nlocal.y) * (isIceBlue * 0.50 + warmLime * 0.40);
  float emeraldInnerSoft = smoothstep(0.045, 0.0, dInner) * isEmerald * 0.12 * smoothDepth;
  float slabRim = (topLeftRim + camWallRim + innerTopCatch + iceRightCatch + violetBotCorners + emeraldInnerSoft + cornerBoost * 0.50 * edgeKey) * lightTilt * dirCatch;

  // Strictly monotonic bevel profile on camera-facing walls
  float shapedBevel = mix(outerRim, smoothstep(0.08, 0.72, bevelFactor), camOuterEdge);
  float bevelGlow = shapedBevel * smoothDepth * interactiveSweep * smoothstep(0.0, 0.055, dInner) * (1.0 - camOuterEdge * 0.55);
  float rimAmp = (bevelGlow * 0.48 + slabRim) * (0.84 + 0.52 * attenRim * keyPower) * (1.0 - violetInnerShadow * 0.65) * mix(1.0, 0.82, uThemeMode);
  float fresnelSuppress = (1.0 - camOuterEdge * 0.85) * (1.0 - violetInnerShadow * 0.65) * (1.0 - isWall * 0.35);
  vec3 rimLight = rimColor * (fresnel * (0.08 + 0.14 * attenRim * keyPower) * fresnelSuppress + rimAmp);

  // 5. Minimal studio ambient fill
  vec3 studioAmbient = glassTint * (0.020 + 0.014 * clamp(N.y * 0.5 + 0.5, 0.0, 1.0));

  // Click energy wave
  float wave = sin(length(vWorldPos.xy) * 6.0 - uTime * 8.0) * 0.5 + 0.5;
  vec3 pulseGlow = glassTint * uPulse * (0.22 + 0.18 * wave);

  // Output true Linear HDR (RGBA16F in WebGL2 MSAA or RGBM in WebGL1 fallback)
  vec3 linearOut = studioAmbient + transmitted + specular + rimLight + pulseGlow;
  gl_FragColor = packHdr(linearOut, uLinearHdr);
}
`,et=`
attribute vec3 aPosition;

uniform mat4 uProjection;
uniform mat4 uView;
uniform mat4 uModel;

varying vec3 vWorldPos;

void main() {
  vec4 worldPos = uModel * vec4(aPosition, 1.0);
  vWorldPos = worldPos.xyz;
  gl_Position = uProjection * uView * worldPos;
}
`,tt=`
precision highp float;

uniform vec3 uLightPos;
uniform float uLightIntensity;
uniform float uPulse;
uniform float uPaletteMode;
uniform float uThemeMode;
uniform vec2 uResolution;
uniform float uLinearHdr;

varying vec3 vWorldPos;

${Z}

void main() {
  vec3 linearOut = evalStudioFloorWithVig(
    vWorldPos.xy,
    gl_FragCoord.xy,
    uResolution,
    uLightPos,
    uLightIntensity,
    uPulse,
    uPaletteMode,
    uThemeMode
  );
  gl_FragColor = packHdr(linearOut, uLinearHdr);
}
`,ot=`
attribute vec3 aPosition;
attribute vec2 aUv;

uniform mat4 uProjection;
uniform mat4 uView;
uniform mat4 uModel;

varying vec3 vWorldPos;
varying vec2 vUv;

void main() {
  vUv = aUv;
  vec4 worldPos = uModel * vec4(aPosition, 1.0);
  vWorldPos = worldPos.xyz;
  gl_Position = uProjection * uView * worldPos;
}
`,At=`
precision highp float;

uniform sampler2D uTextMap;
uniform vec3 uBaseColor;
uniform vec3 uGlowColor;
uniform vec3 uLightPos;
uniform float uLightIntensity;
uniform float uPulse;
uniform float uPaletteMode;
uniform float uThemeMode;
uniform vec2 uResolution;
uniform vec2 uQuadSize;
uniform vec3 uCameraPos;
uniform float uIsAccent;
uniform float uLinearHdr;

varying vec3 vWorldPos;
varying vec2 vUv;

${Z}

void main() {
  // Project camera ray cleanly back onto studio floor plane z = -0.88 so backdrop luminance has zero quad seam
  vec3 rayToFrag = normalize(vWorldPos - uCameraPos);
  float tFloor = (-0.88 - vWorldPos.z) / min(rayToFrag.z, -0.20);
  vec2 floorWorldXY = vWorldPos.xy + rayToFrag.xy * tFloor;

  vec3 floorBg = evalStudioFloorWithVig(
    floorWorldXY,
    gl_FragCoord.xy,
    uResolution,
    uLightPos,
    uLightIntensity,
    uPulse,
    uPaletteMode,
    uThemeMode
  );

  // uTextMap: R = mipmapped glyph alpha, G = SDF (0.5 = contour), B = wide caustic halo
  vec3 tex0 = texture2D(uTextMap, vUv).rgb;
  float frontAlpha = tex0.r;
  float sdf = tex0.g;

  // Exact Blender Solidify 3D parallax extrusion: trace 5 compact depth steps along -V into UV space
  vec3 V = normalize(uCameraPos - vWorldPos);
  vec2 parallaxUv = -(V.xy / max(V.z, 0.25)) * (0.068 / max(uQuadSize, vec2(0.1)));

  float wallCover = 0.0;
  float wallDepth = 0.0;
  vec2 wallSdfUv = vUv;
  for (int i = 1; i <= 5; i++) {
    float t = float(i) * 0.20;
    vec2 sUv = clamp(vUv + parallaxUv * t, vec2(0.002), vec2(0.998));
    float sAlpha = texture2D(uTextMap, sUv).r;
    if (sAlpha > wallCover) {
      wallCover = sAlpha;
      wallDepth = t;
      wallSdfUv = sUv;
    }
  }
  float sideWall = clamp(wallCover - frontAlpha, 0.0, 1.0);

  // Estimate 2D contour normals from SDF central differences for both curved front bevel & 3D side wall
  vec2 eps = mix(vec2(1.0 / 1024.0, 1.0 / 512.0), vec2(1.0 / 512.0, 1.0 / 256.0), uIsAccent) * 1.6;
  float fgL = texture2D(uTextMap, clamp(vUv - vec2(eps.x, 0.0), 0.0, 1.0)).g;
  float fgR = texture2D(uTextMap, clamp(vUv + vec2(eps.x, 0.0), 0.0, 1.0)).g;
  float fgD = texture2D(uTextMap, clamp(vUv - vec2(0.0, eps.y), 0.0, 1.0)).g;
  float fgU = texture2D(uTextMap, clamp(vUv + vec2(0.0, eps.y), 0.0, 1.0)).g;
  vec2 frontGrad = vec2(fgL - fgR, fgD - fgU);
  float frontGradLen = length(frontGrad);
  vec2 frontEdgeDir2D = frontGradLen > 1e-4 ? (frontGrad / frontGradLen) : vec2(0.0, -1.0);

  float gL = texture2D(uTextMap, clamp(wallSdfUv - vec2(eps.x, 0.0), 0.0, 1.0)).g;
  float gR = texture2D(uTextMap, clamp(wallSdfUv + vec2(eps.x, 0.0), 0.0, 1.0)).g;
  float gD = texture2D(uTextMap, clamp(wallSdfUv - vec2(0.0, eps.y), 0.0, 1.0)).g;
  float gU = texture2D(uTextMap, clamp(wallSdfUv + vec2(0.0, eps.y), 0.0, 1.0)).g;
  vec2 edgeGrad = vec2(gL - gR, gD - gU); // Points outward from glyph interior
  float gradLen = length(edgeGrad);
  vec2 edgeDir2D = gradLen > 1e-4 ? (edgeGrad / gradLen) : vec2(0.0, -1.0);
  vec3 Nwall = normalize(vec3(edgeDir2D * 0.90, 0.42));

  // Smooth 3D convex/beveled glass normal across each letter stroke for true curved GGX specular
  float bevelSlope = smoothstep(0.92, 0.48, sdf) * 0.62;
  vec3 Nglyph = normalize(vec3(frontEdgeDir2D * bevelSlope, sqrt(max(1.0 - bevelSlope * bevelSlope, 0.15))));

  // Cycles Point Light 3D falloff (WindowF / WindowF2 have Emission Strength = 0.0)
  vec3 lightVec = uLightPos - vWorldPos;
  float dist = length(lightVec);
  vec3 L = lightVec / max(dist, 0.0001);

  float atten = 1.0 / (0.28 + 0.24 * dist * dist);
  float keyPower = uLightIntensity * (1.0 + uPulse * 0.75);
  float directLight = atten * keyPower;
  float ambientFloor = 0.085;

  // Directional entrance & internal light-piped exit refraction bias relative to live light direction L.xy
  vec2 lightDir2D = L.xy / max(length(L.xy), 1e-4);
  float towardLight = smoothstep(-0.25, 0.90, dot(edgeDir2D, lightDir2D));
  float exitBias = smoothstep(-0.35, 0.92, dot(edgeDir2D, -lightDir2D));

  // Physical colored floor transmission (Transmission=1.0, Roughness=1.0) & Light Mode Charcoal/Emerald albedo
  vec3 glassAlbedoDark = mix(vec3(0.89, 0.93, 0.94), vec3(0.145, 0.96, 0.075), uIsAccent);
  vec3 glassAlbedoLight = mix(vec3(0.068, 0.072, 0.074), vec3(0.068, 0.42, 0.036), uIsAccent);
  vec3 glassAlbedo = mix(glassAlbedoDark, glassAlbedoLight, uThemeMode);
  vec3 frontTransmission = floorBg * glassAlbedo * (mix(0.45, 0.30, uThemeMode) + mix(0.55, 0.25, uThemeMode) * clamp(directLight, 0.0, 1.5));
  float lightScatter = ambientFloor + (0.94 + 0.28 * max(L.z, 0.0)) * directLight * mix(1.0, 0.85, uThemeMode);

  // Responsive 2-lobe GGX glass specular on curved glyph front/bevel normals (true uLightPos direction on hover)
  vec2 lightDelta = uLightPos.xy - vec2(0.0134, 0.3171);
  float lightMove = smoothstep(0.04, 0.85, length(lightDelta));
  vec3 specLightPos = mix(uLightPos + vec3(-0.12, 0.25, 1.15), uLightPos + vec3(0.0, 0.0, 0.26), lightMove);
  vec3 Lspec = normalize(specLightPos - vWorldPos);
  vec3 Hspec = normalize(V + Lspec);
  float NdotV = max(dot(Nglyph, V), 0.001);
  float rText = mix(0.44, 0.22, lightMove);
  float rBevel = mix(0.20, 0.12, lightMove);
  float D_satin = distributionGGX(Nglyph, Hspec, rText);
  float D_bevel = distributionGGX(Nglyph, Hspec, rBevel);
  float G_satin = geometrySchlickGGX(NdotV, rText);
  float G_bevel = geometrySchlickGGX(NdotV, rBevel);
  vec3 F_spec = vec3(0.04) + 0.96 * pow(1.0 - max(dot(Hspec, V), 0.0), 4.0);
  float sheenTerm = (D_satin * G_satin) / max(4.0 * NdotV * max(dot(Nglyph, Lspec), 0.12), 0.12);
  float bevelTerm = (D_bevel * G_bevel) / max(4.0 * NdotV * max(dot(Nglyph, Lspec), 0.12), 0.12);

  float specAtten = 1.0 / (0.22 + 0.55 * dist * dist);
  float specGain = 1.15 + 2.45 * lightMove;
  float bevelWeight = smoothstep(0.84, 0.46, sdf);
  vec3 satinSpecTint = mix(mix(vec3(0.92, 0.95, 0.96), vec3(0.32, 1.00, 0.20), uIsAccent), mix(vec3(0.32, 0.34, 0.36), vec3(0.14, 0.60, 0.10), uIsAccent), uThemeMode);
  vec3 bevelSpecTint = mix(mix(vec3(0.96, 0.98, 0.99), vec3(0.54, 1.12, 0.36), uIsAccent), mix(vec3(0.42, 0.44, 0.46), vec3(0.22, 0.72, 0.16), uThemeMode), uThemeMode);
  vec3 frontGGX = (satinSpecTint * sheenTerm * F_spec * 1.45 + bevelSpecTint * bevelTerm * (0.18 + 0.72 * bevelWeight))
                * max(dot(Nglyph, Lspec), 0.08) * specAtten * keyPower * specGain
                * mix(1.0, mix(0.18, 0.65, lightMove), uThemeMode);

  float innerMask = smoothstep(0.42, 0.98, sdf);
  float rimSoft = smoothstep(0.90, 0.44, sdf);
  vec3 faceTint = glassAlbedo * lightScatter * mix(1.02, 0.88, innerMask * (1.0 - exitBias * 0.65));
  faceTint += glassAlbedo * rimSoft * (0.10 + 0.38 * exitBias + 0.14 * towardLight) * directLight * mix(1.0, 0.30, uThemeMode);
  vec3 frontFaceCol = mix(frontTransmission, faceTint, mix(0.86, 0.78, uThemeMode)) + frontGGX;

  // 3D Extruded Solidify walls: bright directional light-piping + crisp GGX edge catchlights
  float wallNdotL = clamp(dot(Nwall, L) * 0.5 + 0.5, 0.0, 1.0);
  float wallNdotV = max(dot(Nwall, V), 0.05);
  float wallSpec = distributionGGX(Nwall, Hspec, rBevel) * geometrySchlickGGX(wallNdotV, rBevel)
                 / max(4.0 * wallNdotV * max(dot(Nwall, Lspec), 0.12), 0.12);
  float wallDepthFade = 1.0 - 0.22 * wallDepth;
  vec3 wallGlowDark = mix(vec3(1.18, 1.22, 1.25), vec3(0.20, 1.92, 0.10), uIsAccent);
  vec3 wallGlowLight = mix(vec3(0.082, 0.086, 0.090), vec3(0.090, 0.54, 0.050), uIsAccent);
  vec3 wallGlowTint = mix(wallGlowDark, wallGlowLight, uThemeMode);
  vec3 wallCol = wallGlowTint
               * (ambientFloor * 0.75 + (0.70 * exitBias + 0.38 * towardLight + 0.84 * wallNdotL) * directLight * mix(1.0, 0.48, uThemeMode))
               * wallDepthFade
               + bevelSpecTint * wallSpec * max(dot(Nwall, Lspec), 0.08) * specAtten * keyPower * specGain * 0.55 * wallDepthFade * mix(1.0, mix(0.15, 0.55, lightMove), uThemeMode);

  // Clean studio floor behind letters (zero shifted glyph echo; soft optical glow from Bloom pass)
  float outsideMask = 1.0 - clamp(frontAlpha + sideWall * 0.85, 0.0, 1.0);
  vec3 floorWithCaustic = floorBg + uGlowColor * tex0.b * outsideMask * (0.08 * uPulse);

  // Anti-aliased SDF/trilinear blend -> linear HDR output
  float aaFront = mix(smoothstep(0.04, 0.96, frontAlpha), smoothstep(0.43, 0.57, sdf), 0.35);
  vec3 comp = mix(floorWithCaustic, wallCol, smoothstep(0.04, 0.96, sideWall) * 0.94);
  comp = mix(comp, frontFaceCol, aaFront);
  gl_FragColor = packHdr(comp, uLinearHdr);
}
`,Me=`
attribute vec2 aPosition;
varying vec2 vUv;

void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`,it=`
precision highp float;

uniform sampler2D uInputTex;
uniform vec2 uTexelSize;
uniform vec2 uDirection;
uniform float uDoThreshold;
uniform float uThemeMode;
uniform float uLinearHdr;

varying vec2 vUv;

${Z}

vec3 sampleInput(vec2 uv) {
  vec3 c = unpackHdr(texture2D(uInputTex, clamp(uv, vec2(0.001), vec2(0.999))), uLinearHdr);
  if (uDoThreshold > 0.5) {
    // Blender Compositor Glare (Bloom): raise threshold in Light Mode so studio floor stays crisp
    float thresh = mix(1.0, 3.80, uThemeMode);
    float lum = max(c.r, max(c.g, c.b));
    float soft = clamp((lum - (thresh - 0.10)) / 0.20, 0.0, 1.0);
    float knee = soft * soft * 0.10;
    float contrib = max(lum - thresh, knee) / max(lum, 1e-4);
    return min(c * contrib, vec3(6.0));
  }
  return c;
}

void main() {
  // Wide 9-tap Gaussian filter (matching Glare Size = 0.20 silky Bloom halo)
  vec2 stepUv = uTexelSize * uDirection;
  vec3 sum = sampleInput(vUv) * 0.227027;
  sum += sampleInput(vUv + stepUv * 1.384615) * 0.194595;
  sum += sampleInput(vUv - stepUv * 1.384615) * 0.194595;
  sum += sampleInput(vUv + stepUv * 3.230769) * 0.121622;
  sum += sampleInput(vUv - stepUv * 3.230769) * 0.121622;
  sum += sampleInput(vUv + stepUv * 5.100000) * 0.070270;
  sum += sampleInput(vUv - stepUv * 5.100000) * 0.070270;
  gl_FragColor = packHdr(sum, uLinearHdr);
}
`,at=`
precision highp float;

uniform sampler2D uSceneTex;
uniform sampler2D uBloomTex;
uniform float uPulse;
uniform float uThemeMode;
uniform vec2 uTexelSize;
uniform float uLinearHdr;

varying vec2 vUv;

${Z}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec3 evalAgx(vec2 uv) {
  vec2 clampedUv = clamp(uv, vec2(0.0005), vec2(0.9995));
  vec3 sceneLinear = unpackHdr(texture2D(uSceneTex, clampedUv), uLinearHdr);
  vec3 bloomLinear = unpackHdr(texture2D(uBloomTex, clampedUv), uLinearHdr);
  // Blender Mix(ADD) + Glare(Strength = 0.20) prior to AgX View Transform
  return agxToneMap(sceneLinear + bloomLinear * (mix(0.22, 0.15, uThemeMode) + 0.16 * uPulse));
}

float luma(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}

void main() {
  // Post-AgX edge-directed optical FXAA smoothing (works on top of WebGL2 4x MSAA & WebGL1 fallback)
  vec3 rgbM  = evalAgx(vUv);
  vec3 rgbNW = evalAgx(vUv + vec2(-1.0, -1.0) * uTexelSize);
  vec3 rgbNE = evalAgx(vUv + vec2( 1.0, -1.0) * uTexelSize);
  vec3 rgbSW = evalAgx(vUv + vec2(-1.0,  1.0) * uTexelSize);
  vec3 rgbSE = evalAgx(vUv + vec2( 1.0,  1.0) * uTexelSize);

  float lM  = luma(rgbM);
  float lNW = luma(rgbNW);
  float lNE = luma(rgbNE);
  float lSW = luma(rgbSW);
  float lSE = luma(rgbSE);

  float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
  float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
  float contrast = lMax - lMin;

  vec3 outCol = rgbM;
  if (contrast > max(0.0312, lMax * 0.125)) {
    vec2 dir;
    dir.x = -((lNW + lNE) - (lSW + lSE));
    dir.y =  ((lNW + lSW) - (lNE + lSE));
    float dirReduce = max((lNW + lNE + lSW + lSE) * 0.03125, 1.0 / 128.0);
    float rcpDirMin = 1.0 / (min(abs(dir.x), abs(dir.y)) + dirReduce);
    dir = clamp(dir * rcpDirMin, vec2(-4.0), vec2(4.0)) * uTexelSize;

    vec3 rgbA = 0.5 * (evalAgx(vUv + dir * (1.0 / 3.0 - 0.5)) + evalAgx(vUv + dir * (2.0 / 3.0 - 0.5)));
    vec3 rgbB = rgbA * 0.5 + 0.25 * (evalAgx(vUv + dir * -0.5) + evalAgx(vUv + dir * 0.5));
    float lB = luma(rgbB);
    vec3 aaCol = (lB < lMin || lB > lMax) ? rgbA : rgbB;
    outCol = mix(rgbM, aaCol, 0.85);
  }

  float dither = (hash12(gl_FragCoord.xy) - 0.5) / 255.0;
  gl_FragColor = vec4(max(outCol + dither, 0.0), 1.0);
}
`,X=.0134,J=.3171,ce=.18,Fe=1.05,me=13.9486,be=22.895,rt=Math.PI/180,fe=1.8215,Be=.5253,ve=.6994,we=.2487;function Pe(t,e,A){const o=t.createShader(e);if(!o)throw new Error("Unable to create WebGL shader");if(t.shaderSource(o,A),t.compileShader(o),!t.getShaderParameter(o,t.COMPILE_STATUS)){const i=t.getShaderInfoLog(o)||"Unknown shader compile error";throw t.deleteShader(o),new Error(i)}return o}function j(t,e,A,o,i){const a=Pe(t,t.VERTEX_SHADER,e),c=Pe(t,t.FRAGMENT_SHADER,A),n=t.createProgram();if(!n)throw new Error("Unable to create WebGL program");if(t.attachShader(n,a),t.attachShader(n,c),t.linkProgram(n),t.deleteShader(a),t.deleteShader(c),!t.getProgramParameter(n,t.LINK_STATUS)){const r=t.getProgramInfoLog(n)||"Unknown program link error";throw t.deleteProgram(n),new Error(r)}const d={};for(const r of o)d[r]=t.getAttribLocation(n,r);const g={};for(const r of i)g[r]=t.getUniformLocation(n,r);return{program:n,attrs:d,uniforms:g}}function y(t,e,A){const o=t.createBuffer();if(!o)throw new Error("Unable to create WebGL buffer");return t.bindBuffer(e,o),t.bufferData(e,A,t.STATIC_DRAW),o}class st{canvas;callbacks;gl;gl2;useFloatMsaa;floorProg;panesProg;textProg;bloomProg;compositeProg;floorPosBuf;floorIdxBuf;panesPosBuf;panesNormBuf;panesColBuf;panesIdxBuf;panesIndexCount;quadPosBuf;quadUvBuf;quadIdxBuf;postQuadBuf;sceneMsaaFbo=null;sceneMsaaColorRb=null;sceneFbo=null;sceneTex=null;sceneDepthRb=null;bloomFboA=null;bloomTexA=null;bloomFboB=null;bloomTexB=null;bloomW=2;bloomH=2;frutigerTex;nextTex;frutigerCanvas;nextCanvas;frutigerQuadW=fe;frutigerQuadH=Be;nextQuadW=ve;nextQuadH=we;projMat=K();viewMat=K();groupMat=K();localMat=K();modelMat=K();floorModelMat=K();normalMat=_e();mode="cursor";parallaxEnabled=!0;lightIntensity=Fe;lightDepth=ce;targetPalette=0;currentPalette=0;targetTheme=0;currentTheme=0;pointerX=.013;pointerY=.14;pointerActive=!1;touchStartX=0;touchStartY=0;touchStartTime=0;touchLingerTimer=null;staticLightX=X;staticLightY=J;lightX=X;lightY=J;lightZ=ce;targetLightX=X;targetLightY=J;targetLightZ=ce;tiltX=0;tiltY=0;camX=0;camY=0;pulseEnergy=0;elapsed=0;lastTimestamp=0;rafId=0;isHeroVisible=!0;disposed=!1;resolutionW=1;resolutionH=1;intersectionObserver=null;constructor(e,A={}){this.canvas=e,this.callbacks=A;const o=e.getContext("webgl2",{antialias:!0,alpha:!1,powerPreference:"high-performance"}),i=o||e.getContext("webgl",{antialias:!0,alpha:!1,powerPreference:"high-performance"})||e.getContext("experimental-webgl",{antialias:!0,alpha:!1});if(!i)throw A.onError?.("WebGL unavailable"),new Error("WebGL unavailable");this.gl=i,this.gl2=o;const a=o?o.getExtension("EXT_color_buffer_float"):null,c=o?o.getParameter(o.MAX_SAMPLES):0;this.useFloatMsaa=!!(o&&a&&c>=2),this.floorProg=j(i,et,tt,["aPosition"],["uProjection","uView","uModel","uLightPos","uLightIntensity","uPulse","uPaletteMode","uThemeMode","uResolution","uLinearHdr"]),this.panesProg=j(i,Ze,$e,["aPosition","aNormal","aColor"],["uProjection","uView","uModel","uNormalMatrix","uLightPos","uLightIntensity","uPulse","uTime","uPaletteMode","uThemeMode","uCameraPos","uLinearHdr"]),this.textProg=j(i,ot,At,["aPosition","aUv"],["uProjection","uView","uModel","uTextMap","uBaseColor","uGlowColor","uLightPos","uLightIntensity","uPulse","uPaletteMode","uThemeMode","uResolution","uQuadSize","uCameraPos","uIsAccent","uLinearHdr"]),this.bloomProg=j(i,Me,it,["aPosition"],["uInputTex","uTexelSize","uDirection","uDoThreshold","uThemeMode","uLinearHdr"]),this.compositeProg=j(i,Me,at,["aPosition"],["uSceneTex","uBloomTex","uPulse","uThemeMode","uTexelSize","uLinearHdr"]),this.postQuadBuf=y(i,i.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,1,1,-1,-1,1,1,-1,1]));const n=new Float32Array([-22,-14,0,22,-14,0,22,14,0,-22,14,0]),d=new Uint16Array([0,1,2,0,2,3]);this.floorPosBuf=y(i,i.ARRAY_BUFFER,n),this.floorIdxBuf=y(i,i.ELEMENT_ARRAY_BUFFER,d),_(this.floorModelMat,0,0,-.88,0,0,0);const g=We();this.panesPosBuf=y(i,i.ARRAY_BUFFER,g.positions),this.panesNormBuf=y(i,i.ARRAY_BUFFER,g.normals),this.panesColBuf=y(i,i.ARRAY_BUFFER,g.colors),this.panesIdxBuf=y(i,i.ELEMENT_ARRAY_BUFFER,g.indices),this.panesIndexCount=g.indexCount;const r=new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),m=new Float32Array([0,0,1,0,1,1,0,1]);this.quadPosBuf=y(i,i.ARRAY_BUFFER,r),this.quadUvBuf=y(i,i.ARRAY_BUFFER,m),this.quadIdxBuf=y(i,i.ELEMENT_ARRAY_BUFFER,d);const v=le("Frutiger",240,fe,Be,1024,512),f=le("next",180,ve,we,512,256);this.frutigerCanvas=v.canvas,this.frutigerQuadW=v.quadW,this.frutigerQuadH=v.quadH,this.nextCanvas=f.canvas,this.nextQuadW=f.quadW,this.nextQuadH=f.quadH,this.frutigerTex=this.createTextureFromCanvas(this.frutigerCanvas),this.nextTex=this.createTextureFromCanvas(this.nextCanvas),document.fonts&&document.fonts.load&&document.fonts.load('400 240px "Fira Sans"').then(()=>{if(this.disposed)return;const l=le("Frutiger",240,fe,Be,1024,512,this.frutigerCanvas),u=le("next",180,ve,we,512,256,this.nextCanvas);this.frutigerQuadW=l.quadW,this.frutigerQuadH=l.quadH,this.nextQuadW=u.quadW,this.nextQuadH=u.quadH,this.updateTexture(this.frutigerTex,this.frutigerCanvas),this.updateTexture(this.nextTex,this.nextCanvas)}).catch(()=>{}),this.handleResize(),this.bindEvents(),this.callbacks.onLoaded?.(),this.lastTimestamp=performance.now(),this.animate(this.lastTimestamp)}createTextureFromCanvas(e){const o=this.gl.createTexture();if(!o)throw new Error("Unable to create WebGL texture");return this.updateTexture(o,e),o}updateTexture(e,A){const o=this.gl;o.bindTexture(o.TEXTURE_2D,e),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,1),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,A),o.generateMipmap(o.TEXTURE_2D),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR_MIPMAP_LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}bindEvents(){window.addEventListener("resize",this.handleResize),window.addEventListener("pointermove",this.handlePointerMove,{passive:!0}),this.canvas.addEventListener("pointerdown",this.handlePointerDown),document.addEventListener("pointerleave",this.handlePointerLeave),this.canvas.addEventListener("touchstart",this.handleTouchStart,{passive:!0}),this.canvas.addEventListener("touchmove",this.handleTouchMove,{passive:!1}),this.canvas.addEventListener("touchend",this.handleTouchEnd,{passive:!0}),this.canvas.addEventListener("touchcancel",this.handleTouchEnd,{passive:!0}),"IntersectionObserver"in window&&(this.intersectionObserver=new IntersectionObserver(e=>{this.isHeroVisible=e[0]?.isIntersecting??!0},{threshold:.05}),this.intersectionObserver.observe(this.canvas))}handleResize=()=>{if(this.disposed)return;const e=Math.min(window.devicePixelRatio||1,2),A=Math.max(this.canvas.clientWidth||window.innerWidth,1),o=Math.max(this.canvas.clientHeight||window.innerHeight,1),i=A/o;let a=be;i<1.25?a=Math.min(be*(1.25/i),46):o<520&&(a=25),Je(this.projMat,a*rt,i,.1,100),this.resolutionW=Math.round(A*e),this.resolutionH=Math.round(o*e),this.canvas.width=this.resolutionW,this.canvas.height=this.resolutionH,this.gl.viewport(0,0,this.resolutionW,this.resolutionH),this.allocateFramebuffers()};allocateFramebuffers(){const e=this.gl,A=this.gl2;this.deleteFramebuffers();const o=(i,a)=>{const c=e.createTexture();if(!c)throw new Error("Unable to create FBO texture");return e.bindTexture(e.TEXTURE_2D,c),this.useFloatMsaa&&A?A.texImage2D(A.TEXTURE_2D,0,A.RGBA16F,i,a,0,A.RGBA,A.HALF_FLOAT,null):e.texImage2D(e.TEXTURE_2D,0,e.RGBA,i,a,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),c};if(this.sceneTex=o(this.resolutionW,this.resolutionH),this.sceneFbo=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.sceneFbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.sceneTex,0),this.useFloatMsaa&&A){const i=Math.min(4,A.getParameter(A.MAX_SAMPLES));this.sceneMsaaColorRb=A.createRenderbuffer(),A.bindRenderbuffer(A.RENDERBUFFER,this.sceneMsaaColorRb),A.renderbufferStorageMultisample(A.RENDERBUFFER,i,A.RGBA16F,this.resolutionW,this.resolutionH),this.sceneDepthRb=A.createRenderbuffer(),A.bindRenderbuffer(A.RENDERBUFFER,this.sceneDepthRb),A.renderbufferStorageMultisample(A.RENDERBUFFER,i,A.DEPTH_COMPONENT16,this.resolutionW,this.resolutionH),this.sceneMsaaFbo=A.createFramebuffer(),A.bindFramebuffer(A.FRAMEBUFFER,this.sceneMsaaFbo),A.framebufferRenderbuffer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.RENDERBUFFER,this.sceneMsaaColorRb),A.framebufferRenderbuffer(A.FRAMEBUFFER,A.DEPTH_ATTACHMENT,A.RENDERBUFFER,this.sceneDepthRb)}else this.sceneDepthRb=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,this.sceneDepthRb),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT16,this.resolutionW,this.resolutionH),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,this.sceneDepthRb);this.bloomW=Math.max(Math.floor(this.resolutionW/4),2),this.bloomH=Math.max(Math.floor(this.resolutionH/4),2),this.bloomTexA=o(this.bloomW,this.bloomH),this.bloomFboA=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.bloomFboA),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.bloomTexA,0),this.bloomTexB=o(this.bloomW,this.bloomH),this.bloomFboB=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.bloomFboB),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.bloomTexB,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindRenderbuffer(e.RENDERBUFFER,null),e.bindTexture(e.TEXTURE_2D,null)}deleteFramebuffers(){const e=this.gl;this.sceneMsaaFbo&&e.deleteFramebuffer(this.sceneMsaaFbo),this.sceneMsaaColorRb&&e.deleteRenderbuffer(this.sceneMsaaColorRb),this.sceneFbo&&e.deleteFramebuffer(this.sceneFbo),this.sceneTex&&e.deleteTexture(this.sceneTex),this.sceneDepthRb&&e.deleteRenderbuffer(this.sceneDepthRb),this.bloomFboA&&e.deleteFramebuffer(this.bloomFboA),this.bloomTexA&&e.deleteTexture(this.bloomTexA),this.bloomFboB&&e.deleteFramebuffer(this.bloomFboB),this.bloomTexB&&e.deleteTexture(this.bloomTexB),this.sceneMsaaFbo=null,this.sceneMsaaColorRb=null,this.sceneFbo=null,this.sceneTex=null,this.sceneDepthRb=null,this.bloomFboA=null,this.bloomTexA=null,this.bloomFboB=null,this.bloomTexB=null}updatePointerFromClient(e,A){const o=this.canvas.getBoundingClientRect();if(o.width<=0||o.height<=0)return;const i=(e-o.left)/o.width*2-1,a=-((A-o.top)/o.height*2-1);this.pointerX=V(i,-1.35,1.35),this.pointerY=V(a,-1.35,1.35),this.pointerActive=!0}clearTouchLinger(){this.touchLingerTimer!==null&&(window.clearTimeout(this.touchLingerTimer),this.touchLingerTimer=null)}handlePointerMove=e=>{e.pointerType!=="touch"&&(this.clearTouchLinger(),this.updatePointerFromClient(e.clientX,e.clientY))};handlePointerLeave=()=>{this.pointerActive=!1};handlePointerDown=e=>{e.pointerType!=="touch"&&e.button===0&&this.triggerPulse()};handleTouchStart=e=>{if(e.touches.length!==1)return;const A=e.touches[0];this.clearTouchLinger(),this.touchStartX=A.clientX,this.touchStartY=A.clientY,this.touchStartTime=performance.now(),this.updatePointerFromClient(A.clientX,A.clientY)};handleTouchMove=e=>{if(e.touches.length!==1)return;e.preventDefault();const A=e.touches[0];this.clearTouchLinger(),this.updatePointerFromClient(A.clientX,A.clientY)};handleTouchEnd=e=>{const A=e.changedTouches[0];if(A){const o=performance.now()-this.touchStartTime,i=Math.hypot(A.clientX-this.touchStartX,A.clientY-this.touchStartY);o<260&&i<14&&this.triggerPulse()}this.clearTouchLinger(),this.touchLingerTimer=window.setTimeout(()=>{this.pointerActive=!1,this.touchLingerTimer=null},2600)};triggerPulse(){this.pulseEnergy=1}setMode(e){this.mode=e}setStaticLightXY(e,A){this.staticLightX=e,this.staticLightY=A,this.lightX=e,this.lightY=A,this.targetLightX=e,this.targetLightY=A}setIntensity(e){this.lightIntensity=V(e,.35,2.2)}setLightDepth(e){this.lightDepth=V(e,-.6,3.6)}setParallax(e){this.parallaxEnabled=e}setPalette(e){this.targetPalette=e==="luna"?1:0}setTheme(e,A=!1){this.targetTheme=e==="light"?1:0,A&&(this.currentTheme=this.targetTheme)}reset(){this.mode="cursor",this.parallaxEnabled=!0,this.lightIntensity=Fe,this.lightDepth=ce,this.staticLightX=X,this.staticLightY=J,this.targetPalette=0,this.pointerActive=!1,this.pointerX=.013,this.pointerY=.14,this.triggerPulse()}animate=e=>{if(this.disposed)return;this.rafId=requestAnimationFrame(this.animate);const A=(e-this.lastTimestamp)*.001;if(this.lastTimestamp=e,!this.isHeroVisible)return;const o=V(A,.001,.05);if(this.elapsed+=o,this.mode==="cursor")this.pointerActive?(this.targetLightX=this.pointerX*3.85,this.targetLightY=this.pointerY*2.35+.15,this.targetLightZ=this.lightDepth):(this.targetLightX=X+Math.sin(this.elapsed*.5)*.14,this.targetLightY=J+Math.cos(this.elapsed*.4)*.1,this.targetLightZ=this.lightDepth);else if(this.mode==="orbit"){const d=this.elapsed*.85;this.targetLightX=Math.cos(d)*2.65,this.targetLightY=Math.sin(d*.8)*1.55+.2,this.targetLightZ=this.lightDepth+Math.sin(d*.5)*.5}else this.targetLightX=this.staticLightX,this.targetLightY=this.staticLightY,this.targetLightZ=this.lightDepth;const i=1-Math.exp(-o*8.5);this.lightX=k(this.lightX,this.targetLightX,i),this.lightY=k(this.lightY,this.targetLightY,i),this.lightZ=k(this.lightZ,this.targetLightZ,i);const a=this.parallaxEnabled&&this.mode==="cursor"?this.pointerActive?this.pointerX:Math.sin(this.elapsed*.45)*.08:0,c=this.parallaxEnabled&&this.mode==="cursor"?this.pointerActive?this.pointerY:Math.cos(this.elapsed*.35)*.06:0,n=1-Math.exp(-o*5.2);this.tiltX=k(this.tiltX,a,n),this.tiltY=k(this.tiltY,c,n),this.camX=this.tiltX*.28,this.camY=this.tiltY*.18,je(this.viewMat,this.camX,this.camY,me,0,0,0),this.pulseEnergy*=Math.exp(-o*3.4),this.pulseEnergy<.001&&(this.pulseEnergy=0),this.currentPalette=k(this.currentPalette,this.targetPalette,1-Math.exp(-o*6)),this.currentTheme=k(this.currentTheme,this.targetTheme,1-Math.exp(-o*6)),this.render()};bindAttr(e,A,o){if(e<0)return;const i=this.gl;i.bindBuffer(i.ARRAY_BUFFER,A),i.enableVertexAttribArray(e),i.vertexAttribPointer(e,o,i.FLOAT,!1,0,0)}render(){const e=this.gl,A=this.gl2,o=this.useFloatMsaa?1:0;e.bindFramebuffer(e.FRAMEBUFFER,this.useFloatMsaa?this.sceneMsaaFbo:this.sceneFbo),e.viewport(0,0,this.resolutionW,this.resolutionH),e.clearColor(0,0,0,this.useFloatMsaa?1:1/255),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.disable(e.DEPTH_TEST),e.depthMask(!1),e.disable(e.BLEND),e.disable(e.CULL_FACE),e.useProgram(this.floorProg.program),this.bindAttr(this.floorProg.attrs.aPosition,this.floorPosBuf,3),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.floorIdxBuf),e.uniformMatrix4fv(this.floorProg.uniforms.uProjection,!1,this.projMat),e.uniformMatrix4fv(this.floorProg.uniforms.uView,!1,this.viewMat),e.uniformMatrix4fv(this.floorProg.uniforms.uModel,!1,this.floorModelMat),e.uniform3f(this.floorProg.uniforms.uLightPos,this.lightX,this.lightY,this.lightZ),e.uniform1f(this.floorProg.uniforms.uLightIntensity,this.lightIntensity),e.uniform1f(this.floorProg.uniforms.uPulse,this.pulseEnergy),e.uniform1f(this.floorProg.uniforms.uPaletteMode,this.currentPalette),e.uniform1f(this.floorProg.uniforms.uThemeMode,this.currentTheme),e.uniform2f(this.floorProg.uniforms.uResolution,this.resolutionW,this.resolutionH),e.uniform1f(this.floorProg.uniforms.uLinearHdr,o),e.drawElements(e.TRIANGLES,6,e.UNSIGNED_SHORT,0),_(this.groupMat,0,0,0,-this.tiltY*.075,this.tiltX*.105,0),e.enable(e.DEPTH_TEST),e.depthMask(!0),_(this.localMat,ge[0],ge[1],ge[2],de[0],de[1],de[2]),he(this.modelMat,this.groupMat,this.localMat),qe(this.normalMat,this.modelMat),e.useProgram(this.panesProg.program),this.bindAttr(this.panesProg.attrs.aPosition,this.panesPosBuf,3),this.bindAttr(this.panesProg.attrs.aNormal,this.panesNormBuf,3),this.bindAttr(this.panesProg.attrs.aColor,this.panesColBuf,3),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.panesIdxBuf),e.uniformMatrix4fv(this.panesProg.uniforms.uProjection,!1,this.projMat),e.uniformMatrix4fv(this.panesProg.uniforms.uView,!1,this.viewMat),e.uniformMatrix4fv(this.panesProg.uniforms.uModel,!1,this.modelMat),e.uniformMatrix3fv(this.panesProg.uniforms.uNormalMatrix,!1,this.normalMat),e.uniform3f(this.panesProg.uniforms.uLightPos,this.lightX,this.lightY,this.lightZ),e.uniform1f(this.panesProg.uniforms.uLightIntensity,this.lightIntensity),e.uniform1f(this.panesProg.uniforms.uPulse,this.pulseEnergy),e.uniform1f(this.panesProg.uniforms.uTime,this.elapsed),e.uniform1f(this.panesProg.uniforms.uPaletteMode,this.currentPalette),e.uniform1f(this.panesProg.uniforms.uThemeMode,this.currentTheme),e.uniform3f(this.panesProg.uniforms.uCameraPos,this.camX,this.camY,me),e.uniform1f(this.panesProg.uniforms.uLinearHdr,o),e.drawElements(e.TRIANGLES,this.panesIndexCount,e.UNSIGNED_SHORT,0),e.depthMask(!1),e.disable(e.BLEND),e.useProgram(this.textProg.program),this.bindAttr(this.textProg.attrs.aPosition,this.quadPosBuf,3),this.bindAttr(this.textProg.attrs.aUv,this.quadUvBuf,2),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.quadIdxBuf),e.uniformMatrix4fv(this.textProg.uniforms.uProjection,!1,this.projMat),e.uniformMatrix4fv(this.textProg.uniforms.uView,!1,this.viewMat),e.uniform3f(this.textProg.uniforms.uLightPos,this.lightX,this.lightY,this.lightZ),e.uniform1f(this.textProg.uniforms.uLightIntensity,this.lightIntensity),e.uniform1f(this.textProg.uniforms.uPulse,this.pulseEnergy),e.uniform1f(this.textProg.uniforms.uPaletteMode,this.currentPalette),e.uniform1f(this.textProg.uniforms.uThemeMode,this.currentTheme),e.uniform2f(this.textProg.uniforms.uResolution,this.resolutionW,this.resolutionH),e.uniform3f(this.textProg.uniforms.uCameraPos,this.camX,this.camY,me),e.uniform1f(this.textProg.uniforms.uLinearHdr,o),e.uniform1i(this.textProg.uniforms.uTextMap,0),_(this.localMat,-.42825,-1.2505,.068,0,0,0,this.frutigerQuadW,this.frutigerQuadH,1),he(this.modelMat,this.groupMat,this.localMat),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.frutigerTex),e.uniformMatrix4fv(this.textProg.uniforms.uModel,!1,this.modelMat),e.uniform3f(this.textProg.uniforms.uBaseColor,.96,.98,1),e.uniform3f(this.textProg.uniforms.uGlowColor,.78,.82,.86),e.uniform2f(this.textProg.uniforms.uQuadSize,this.frutigerQuadW,this.frutigerQuadH),e.uniform1f(this.textProg.uniforms.uIsAccent,0),e.drawElements(e.TRIANGLES,6,e.UNSIGNED_SHORT,0),_(this.localMat,.929,-1.0898,.068,0,0,0,this.nextQuadW,this.nextQuadH,1),he(this.modelMat,this.groupMat,this.localMat),e.bindTexture(e.TEXTURE_2D,this.nextTex),e.uniformMatrix4fv(this.textProg.uniforms.uModel,!1,this.modelMat),e.uniform3f(this.textProg.uniforms.uBaseColor,.0467,1,.0395),e.uniform3f(this.textProg.uniforms.uGlowColor,.036,1.5169,.05),e.uniform2f(this.textProg.uniforms.uQuadSize,this.nextQuadW,this.nextQuadH),e.uniform1f(this.textProg.uniforms.uIsAccent,1),e.drawElements(e.TRIANGLES,6,e.UNSIGNED_SHORT,0),this.useFloatMsaa&&A&&(A.bindFramebuffer(A.READ_FRAMEBUFFER,this.sceneMsaaFbo),A.bindFramebuffer(A.DRAW_FRAMEBUFFER,this.sceneFbo),A.blitFramebuffer(0,0,this.resolutionW,this.resolutionH,0,0,this.resolutionW,this.resolutionH,A.COLOR_BUFFER_BIT,A.NEAREST)),e.disable(e.DEPTH_TEST),e.disableVertexAttribArray(1),e.disableVertexAttribArray(2),e.useProgram(this.bloomProg.program),this.bindAttr(this.bloomProg.attrs.aPosition,this.postQuadBuf,2),e.viewport(0,0,this.bloomW,this.bloomH),e.uniform1f(this.bloomProg.uniforms.uThemeMode,this.currentTheme),e.uniform1f(this.bloomProg.uniforms.uLinearHdr,o),e.bindFramebuffer(e.FRAMEBUFFER,this.bloomFboA),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.sceneTex),e.uniform1i(this.bloomProg.uniforms.uInputTex,0),e.uniform2f(this.bloomProg.uniforms.uTexelSize,1/this.resolutionW,1/this.resolutionH),e.uniform2f(this.bloomProg.uniforms.uDirection,2.2,0),e.uniform1f(this.bloomProg.uniforms.uDoThreshold,1),e.drawArrays(e.TRIANGLES,0,6),e.bindFramebuffer(e.FRAMEBUFFER,this.bloomFboB),e.bindTexture(e.TEXTURE_2D,this.bloomTexA),e.uniform2f(this.bloomProg.uniforms.uTexelSize,1/this.bloomW,1/this.bloomH),e.uniform2f(this.bloomProg.uniforms.uDirection,0,1.4),e.uniform1f(this.bloomProg.uniforms.uDoThreshold,0),e.drawArrays(e.TRIANGLES,0,6),e.bindFramebuffer(e.FRAMEBUFFER,this.bloomFboA),e.bindTexture(e.TEXTURE_2D,this.bloomTexB),e.uniform2f(this.bloomProg.uniforms.uDirection,2,0),e.drawArrays(e.TRIANGLES,0,6),e.bindFramebuffer(e.FRAMEBUFFER,this.bloomFboB),e.bindTexture(e.TEXTURE_2D,this.bloomTexA),e.uniform2f(this.bloomProg.uniforms.uDirection,0,2),e.drawArrays(e.TRIANGLES,0,6),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.resolutionW,this.resolutionH),e.useProgram(this.compositeProg.program),this.bindAttr(this.compositeProg.attrs.aPosition,this.postQuadBuf,2),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.sceneTex),e.uniform1i(this.compositeProg.uniforms.uSceneTex,0),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,this.bloomTexB),e.uniform1i(this.compositeProg.uniforms.uBloomTex,1),e.uniform1f(this.compositeProg.uniforms.uPulse,this.pulseEnergy),e.uniform1f(this.compositeProg.uniforms.uThemeMode,this.currentTheme),e.uniform2f(this.compositeProg.uniforms.uTexelSize,1/this.resolutionW,1/this.resolutionH),e.uniform1f(this.compositeProg.uniforms.uLinearHdr,o),e.drawArrays(e.TRIANGLES,0,6),e.depthMask(!0),Xe(this.modelMat)}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),this.clearTouchLinger(),window.removeEventListener("resize",this.handleResize),window.removeEventListener("pointermove",this.handlePointerMove),this.canvas.removeEventListener("pointerdown",this.handlePointerDown),document.removeEventListener("pointerleave",this.handlePointerLeave),this.canvas.removeEventListener("touchstart",this.handleTouchStart),this.canvas.removeEventListener("touchmove",this.handleTouchMove),this.canvas.removeEventListener("touchend",this.handleTouchEnd),this.canvas.removeEventListener("touchcancel",this.handleTouchEnd),this.intersectionObserver?.disconnect();const e=this.gl;this.deleteFramebuffers(),e.deleteBuffer(this.floorPosBuf),e.deleteBuffer(this.floorIdxBuf),e.deleteBuffer(this.panesPosBuf),e.deleteBuffer(this.panesNormBuf),e.deleteBuffer(this.panesColBuf),e.deleteBuffer(this.panesIdxBuf),e.deleteBuffer(this.quadPosBuf),e.deleteBuffer(this.quadUvBuf),e.deleteBuffer(this.quadIdxBuf),e.deleteBuffer(this.postQuadBuf),e.deleteTexture(this.frutigerTex),e.deleteTexture(this.nextTex),e.deleteProgram(this.floorProg.program),e.deleteProgram(this.panesProg.program),e.deleteProgram(this.textProg.program),e.deleteProgram(this.bloomProg.program),e.deleteProgram(this.compositeProg.program)}}const nt=""+new URL("frutigernext_dark-ptBjCrNQ.webp",import.meta.url).href,lt=""+new URL("frutigernext_light-Dd3oOXVp.webp",import.meta.url).href,O=["overview","architecture","modules","license"],ct="Frutiger next — Interactive 3D & Windows 11 GUI Restoration",ut={overview:"Overview",architecture:"Architecture",modules:"Modules",license:"License"};function q(t){if(!t)return null;const e=t.trim().replace(/^#\/?/,"").toLowerCase();return O.includes(e)?e:null}function Ie(t){const e=new URL(t,window.location.origin),A=e.pathname.replace(/\/+$/,"").split("/").filter(Boolean),o=A.length>0?q(A[A.length-1]):null,i=o?A.slice(0,-1):A,a=o||q(e.hash);return{basePath:i.length>0?"/"+i.join("/"):"",section:a,search:e.search}}function gt(t,e,A){if(!O.some(s=>document.getElementById(s)!==null))return;const i=Array.from(document.querySelectorAll(".topnav a[data-section]")),a=Array.from(document.querySelectorAll("a[data-section]"));let c=e,n=0,d=null,g=!1,r=null,m=!1;const v=s=>{const B=s?`${t}/${s}`:t||"/",w=window.location.search||A||"";return`${B}${w}`};a.forEach(s=>{const B=s.dataset.section,w=B==="hero"?null:q(B);s.setAttribute("href",v(w))});const f=s=>{i.forEach(B=>{B.classList.toggle("is-active",B.dataset.section===s)}),document.title=s?`Frutiger next · ${ut[s]}`:ct},l=s=>s?Math.max(0,Math.round(s.getBoundingClientRect().top+window.scrollY)):0,u=s=>{if(!s)return;const B=O.indexOf(s);O.slice(0,B+1).forEach(w=>{document.getElementById(w)?.querySelectorAll(".reveal").forEach(b=>b.classList.add("visible"))})},E=()=>{const s=window.scrollY,B=window.innerHeight||document.documentElement.clientHeight,w=document.documentElement.scrollHeight;if(w>B&&s+B>=w-28)return"license";const M=s+B*.42;for(let b=O.length-1;b>=0;b--){const G=O[b],H=document.getElementById(G);if(H&&M>=l(H))return G}return null},x=(s,B)=>{if(c=s,f(s),window.location.protocol==="file:"||!window.history||typeof window.history.replaceState!="function")return;const w=v(s);if(window.location.pathname+window.location.search+window.location.hash!==w)try{B&&typeof window.history.pushState=="function"?window.history.pushState({section:s},"",w):window.history.replaceState({section:s},"",w)}catch{}},F=()=>{d!==null&&(window.clearTimeout(d),d=null),g=!1,r=null},Q=s=>s?l(document.getElementById(s)):0,T=(s,B={})=>{const w=q(s),M=Q(w),b=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,G=!!B.instant||b;u(w),B.syncUrl!==!1?x(w,!!B.push):(c=w,f(w)),F(),g=!0,r=w,G?(window.scrollTo(0,M),d=window.setTimeout(F,120)):(d=window.setTimeout(F,1e3),window.scrollTo({top:M,behavior:"smooth"}))},N=()=>{if(n=0,g){const B=Q(r);Math.abs(window.scrollY-B)<=8&&F();return}const s=E();s!==c&&x(s,!1)},p=()=>{n||(n=window.requestAnimationFrame(N))},C=s=>{if(s.type==="pointerdown"){const B=document.getElementById("fn-edge-scrollbar"),w=s.target;if(!B||!w||w!==B&&!B.contains(w))return}else if(s.type==="keydown"&&s instanceof KeyboardEvent&&!["ArrowDown","ArrowUp","PageDown","PageUp","Home","End"," "].includes(s.key))return;m=!0,F()};a.forEach(s=>{s.addEventListener("click",B=>{if(B.metaKey||B.ctrlKey||B.shiftKey||B.altKey||B.button!==0)return;B.preventDefault();const w=s.dataset.section,M=w==="hero"?null:q(w);T(M,{push:!0})})}),window.addEventListener("popstate",()=>{const s=Ie(window.location.pathname+window.location.search+window.location.hash);T(s.section,{syncUrl:!1})}),window.addEventListener("scroll",p,{passive:!0}),window.addEventListener("wheel",C,{passive:!0}),window.addEventListener("touchstart",C,{passive:!0}),window.addEventListener("pointerdown",C,{passive:!0}),window.addEventListener("keydown",C,{passive:!0}),x(e,!1),e&&(window.requestAnimationFrame(()=>{T(e,{instant:!0,syncUrl:!1})}),window.setTimeout(()=>{if(!m&&c){const s=Q(c);Math.abs(window.scrollY-s)>4&&window.scrollTo(0,s)}},140))}function dt(){const t=document.getElementById("fn-edge-scrollbar");t&&t.parentNode&&t.parentNode.removeChild(t);const e=document.createElement("div");e.className="fn-edge-scrollbar is-hidden",e.id="fn-edge-scrollbar",e.setAttribute("aria-hidden","true");const A=document.createElement("div");A.className="fn-edge-track";const o=document.createElement("div");o.className="fn-edge-thumb",o.id="fn-edge-thumb",A.appendChild(o),e.appendChild(A),document.body.appendChild(e);let i=0,a=null,c=!1,n=!1,d=0,g=0,r=48,m=1;const v=()=>{const C=window.innerHeight||document.documentElement.clientHeight,s=document.documentElement.scrollHeight;return{clientH:C,scrollH:s,maxScroll:s-C}},f=()=>{i=0;const{clientH:C,scrollH:s,maxScroll:B}=v();if(B<=2){e.classList.add("is-hidden");return}e.classList.remove("is-hidden");const w=A.clientHeight||Math.max(100,C-28);r=Math.max(44,Math.min(Math.round(w*.5),Math.round(C/s*w))),m=Math.max(1,w-r);const M=Math.max(0,Math.min(1,window.scrollY/B));o.style.height=`${r}px`,o.style.transform=`translate3d(0, ${(M*m).toFixed(1)}px, 0)`},l=()=>{i||(i=window.requestAnimationFrame(f))},u=()=>{e.classList.add("is-scrolling"),a!==null&&window.clearTimeout(a),a=window.setTimeout(()=>{e.classList.remove("is-scrolling"),a=null},950)},E=()=>{l(),u()},x=()=>{c=!0,e.classList.add("is-hovered"),l()},F=()=>{c=!1,e.classList.remove("is-hovered")},Q=C=>{if(!n)return;const{maxScroll:s}=v();if(s<=0)return;const B=C.clientY-d,w=Math.max(0,Math.min(s,g+B/m*s));window.scrollTo({top:w,behavior:"instant"})},T=()=>{n&&(n=!1,e.classList.remove("is-dragging"),document.documentElement.classList.remove("fn-scrollbar-dragging"),document.body.classList.remove("fn-scrollbar-dragging"),window.removeEventListener("pointermove",Q),window.removeEventListener("pointerup",T),window.removeEventListener("pointercancel",T),c||u())},N=C=>{if(C.button!==0&&C.pointerType==="mouse")return;C.preventDefault(),f();const{maxScroll:s}=v();if(!(s<=2)){if(C.target!==o){const B=A.getBoundingClientRect(),w=C.clientY-B.top,M=Math.max(0,Math.min(1,(w-r/2)/m));window.scrollTo({top:M*s,behavior:"instant"}),f()}n=!0,d=C.clientY,g=window.scrollY,e.classList.add("is-dragging"),document.documentElement.classList.add("fn-scrollbar-dragging"),document.body.classList.add("fn-scrollbar-dragging"),window.addEventListener("pointermove",Q),window.addEventListener("pointerup",T),window.addEventListener("pointercancel",T)}};window.addEventListener("scroll",E,{passive:!0}),e.addEventListener("pointerenter",x),e.addEventListener("pointerleave",F),e.addEventListener("pointerdown",N),window.addEventListener("resize",l,{passive:!0});let p=null;return"ResizeObserver"in window&&(p=new ResizeObserver(l),p.observe(document.body)),l(),()=>{i&&(window.cancelAnimationFrame(i),i=0),a!==null&&(window.clearTimeout(a),a=null),n?T():(window.removeEventListener("pointermove",Q),window.removeEventListener("pointerup",T),window.removeEventListener("pointercancel",T),document.documentElement.classList.remove("fn-scrollbar-dragging"),document.body.classList.remove("fn-scrollbar-dragging")),p&&(p.disconnect(),p=null),window.removeEventListener("scroll",E),e.removeEventListener("pointerenter",x),e.removeEventListener("pointerleave",F),e.removeEventListener("pointerdown",N),window.removeEventListener("resize",l),e.parentNode&&e.parentNode.removeChild(e)}}function ht(){try{const t=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(t.getContext("webgl2")||t.getContext("webgl")))}catch{return!1}}function Re(){const t=document.getElementById("frutiger-canvas"),e=document.getElementById("loading-badge"),A=document.getElementById("webgl-fallback");let o=null,i=!1;try{o=window.sessionStorage.getItem("fn_redirect"),o&&window.sessionStorage.removeItem("fn_redirect"),i=window.sessionStorage.getItem("fn_flight_enter")==="1",i&&window.sessionStorage.removeItem("fn_flight_enter")}catch{}i&&document.documentElement.classList.add("fn-flight-entering");const a=o&&o.startsWith("/")&&!o.startsWith("//")?o:window.location.pathname+window.location.search+window.location.hash,c=Ie(a),n=new URLSearchParams(c.search||window.location.search),d=n.get("clean")==="1";d&&(document.documentElement.classList.add("clean-capture"),document.body.classList.add("wallpaper-mode"));let g=n.get("theme")==="light"?"light":"dark";document.documentElement.dataset.theme=g;let r="cursor",m=.18,v=1.05,f=!0;const l=document.getElementById("fallback-img-dark"),u=document.getElementById("fallback-img-light"),E=document.getElementById("hint-static"),x=document.getElementById("btn-3d-toggle"),F=document.getElementById("label-3d-toggle"),Q=document.getElementById("panel-3d-label"),T=document.getElementById("chk-3d-enabled"),N=document.getElementById("studio-3d-controls");let p=null,C=!1,s=!1,B=!i;const w=()=>{s||(s=!0,l&&!l.src&&(l.src=nt),u&&!u.src&&(u.src=lt))};i&&(w(),A?.classList.remove("hidden"),A?.classList.add("is-flight-bridge"));const M=h=>{B||(B=!0,document.documentElement.classList.remove("fn-flight-entering"),A&&(h?(A.classList.add("is-fading"),window.setTimeout(()=>{A.classList.add("hidden"),A.classList.remove("is-flight-bridge","is-fading")},400)):A.classList.remove("is-flight-bridge","is-fading")))},b=!!(t&&ht()),G=n.get("3d");let H=!1;try{H=window.localStorage.getItem("fn_3d_disabled")==="1"}catch{}let I=b&&G!=="0"&&(G==="1"||!H);const D=()=>{if(!(!t||p))if(i?e?.classList.add("hidden","done"):e?.classList.remove("hidden","done"),p=new st(t,{onLoaded:()=>{e?.classList.add("done"),window.setTimeout(()=>e?.classList.add("hidden"),400),M(!0)},onError:()=>{C=!0,M(!1),R(!1,!1,"unavailable")}}),p.setTheme(g,!0),p.setLightDepth(m),p.setIntensity(v),p.setParallax(f),d){p.setMode("static");const h=n.get("lx"),L=n.get("ly");if(h!==null&&L!==null){const P=parseFloat(h),U=parseFloat(L);!Number.isNaN(P)&&!Number.isNaN(U)&&p.setStaticLightXY(P,U)}}else p.setMode(r)},R=(h,L=!0,P)=>{const U=b&&!C,xe=U&&h,De=U?P||"manual":"unavailable";if(I=xe,U?(x&&(x.disabled=!1),T&&(T.disabled=!1),Q&&(Q.textContent="Interactive 3D (WebGL)")):(x&&(x.disabled=!0),T&&(T.disabled=!0),Q&&(Q.textContent="Interactive 3D (Unavailable)")),xe){if(document.body.classList.remove("mode-2d"),B&&A?.classList.add("hidden"),N?.classList.remove("is-disabled"),x&&(x.setAttribute("aria-pressed","true"),x.classList.remove("is-off")),F&&(F.textContent="3D On"),T&&(T.checked=!0),L)try{window.localStorage.setItem("fn_3d_disabled","0")}catch{}D()}else if(p&&(p.dispose(),p=null),e?.classList.add("done","hidden"),w(),A?.classList.remove("hidden"),document.body.classList.add("mode-2d"),N?.classList.add("is-disabled"),x&&(x.setAttribute("aria-pressed","false"),x.classList.add("is-off")),F&&(F.textContent=De==="unavailable"?"2D Mode":"3D Off"),T&&(T.checked=!1),E&&(E.textContent=De==="unavailable"?"Static wallpaper mode (WebGL unavailable)":"Static 2D wallpaper (3D off)"),L&&U)try{window.localStorage.setItem("fn_3d_disabled","1")}catch{}};R(I,!1,b?"manual":"unavailable"),i&&!I?window.requestAnimationFrame(()=>M(!1)):i&&window.setTimeout(()=>M(I),750);const S=document.getElementById("studio-toggle"),$=document.getElementById("studio-panel");S?.addEventListener("click",()=>{if(!$)return;$.hasAttribute("hidden")?($.removeAttribute("hidden"),S.setAttribute("aria-expanded","true")):($.setAttribute("hidden",""),S.setAttribute("aria-expanded","false"))}),x?.addEventListener("click",()=>{!b||C||R(!I,!0,"manual")}),T?.addEventListener("change",()=>{if(!b||C){T.checked=!1;return}R(T.checked,!0,"manual")});const ue=document.querySelectorAll("[data-mode]");ue.forEach(h=>{h.addEventListener("click",()=>{const L=h.dataset.mode;L&&(r=L,ue.forEach(P=>P.classList.toggle("active",P===h)),p?.setMode(L))})});const ee=document.getElementById("slider-depth"),te=document.getElementById("val-depth"),oe=document.getElementById("slider-intensity"),Ae=document.getElementById("val-intensity"),ie=document.getElementById("chk-parallax"),Se=document.getElementById("btn-reset");ee?.addEventListener("input",()=>{const h=parseFloat(ee.value);m=h,te&&(te.textContent=h.toFixed(2)),p?.setLightDepth(h)}),oe?.addEventListener("input",()=>{const h=parseFloat(oe.value);v=h,Ae&&(Ae.textContent=h.toFixed(2)),p?.setIntensity(h)}),ie?.addEventListener("change",()=>{f=ie.checked,p?.setParallax(f)});const Ue=document.getElementById("btn-theme-toggle"),Ee=document.getElementById("theme-toggle-label"),Ce=document.querySelectorAll("[data-theme-mode]"),ae=h=>{g=h,document.documentElement.dataset.theme=h,Ee&&(Ee.textContent=h==="light"?"Light":"Dark"),Ce.forEach(L=>L.classList.toggle("active",L.dataset.themeMode===h)),p?.setTheme(h)};ae(g),Ue?.addEventListener("click",()=>{ae(g==="dark"?"light":"dark")}),Ce.forEach(h=>{h.addEventListener("click",()=>{const L=h.dataset.themeMode;L&&ae(L)})}),Se?.addEventListener("click",()=>{r="cursor",m=.18,v=1.05,f=!0,p?.reset(),ue.forEach(h=>h.classList.toggle("active",h.dataset.mode==="cursor")),ee&&(ee.value="0.18"),te&&(te.textContent="0.18"),oe&&(oe.value="1.05"),Ae&&(Ae.textContent="1.05"),ie&&(ie.checked=!0)});const ye=document.getElementById("btn-wallpaper-mode"),pe=()=>{document.body.classList.toggle("wallpaper-mode")};ye?.addEventListener("click",pe),window.addEventListener("keydown",h=>{h.target instanceof HTMLInputElement||h.target instanceof HTMLTextAreaElement||(h.key==="h"||h.key==="H"?pe():(h.key==="t"||h.key==="T")&&ae(g==="dark"?"light":"dark"))});const Ne=document.querySelectorAll(".glass-card"),Te=(h,L,P)=>{const U=h.getBoundingClientRect();h.style.setProperty("--card-x",`${L-U.left}px`),h.style.setProperty("--card-y",`${P-U.top}px`)};Ne.forEach(h=>{h.addEventListener("pointermove",L=>Te(h,L.clientX,L.clientY)),h.addEventListener("pointerdown",L=>Te(h,L.clientX,L.clientY))});const Le=document.querySelectorAll(".reveal");if("IntersectionObserver"in window){const h=new IntersectionObserver(L=>{for(const P of L)P.isIntersecting&&(P.target.classList.add("visible"),h.unobserve(P.target))},{threshold:.12});Le.forEach(L=>h.observe(L))}else Le.forEach(h=>h.classList.add("visible"));const Ge=dt();gt(c.basePath,c.section,c.search),window.addEventListener("beforeunload",()=>{Ge(),p?.dispose()})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Re):Re();
