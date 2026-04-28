"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
function activate(context) {
    const quotes = [
        "Верь в себя и всё будет возможно.",
        "Каждый день — новый шанс изменить свою жизнь.",
        "Успех начинается с первого шага.",
        "Не бойся ошибок, бойся не пытаться.",
        "Трудности — это ступени к успеху.",
        "Сделай сегодня то, что другие не хотят, и завтра будешь жить так, как другие не могут.",
        "Возможности не приходят, их создают.",
        "Секрет успеха — начать.",
        "Одна ошибка - и ты ошибся. Так ещё мой дед говорил",
        "Не останавливайся, пока не будешь горд собой.",
        "Ты сильнее, чем думаешь.",
        "Каждая цель начинается с решения попробовать.",
        "Действуй сейчас, нет идеального момента.",
        "Не жди идеальных условий, создавай их.",
        "Самое большое приключение — быть собой.",
        "Ты можешь всё, что захочешь.",
        "Вдохновляйся великими, достигай выдающихся.",
        "Сделай первый шаг и дорога появится.",
        "Успех — это серия небольших побед.",
        "Мечтай без страха, действуй без сомнений.",
        "Каждое утро — новая возможность.",
        "По статистике каждый второй человек попадает на допсу. Я не попал",
        "Не бойся идти медленно, бойся стоять на месте.",
        "Достичь невозможно только то, что ты считаешь невозможным.",
        "Работай усердно в тишине, дай успеху быть твоим шумом.",
        "Будь лучшей версией себя.",
        "Твой потенциал безграничен.",
        "239",
        "Каждая неудача — это урок на пути к успеху.",
        "Никогда не поздно начать.",
        "Старайся не стать успешным, а ценным.",
        "Живи своей мечтой, а не чужой.",
        "Только ты управляешь своей судьбой.",
        "Стремись к прогрессу, а не к совершенству.",
        "Сила воли — ключ к достижению целей.",
        "Не сдавайся, великие дела требуют времени.",
        "Упорство побеждает талант, когда талант не упорно.",
        "Верные усилия приводят к большим результатам.",
        "Ты — архитектор своей жизни.",
        "С новым годом!",
        "Каждый день делай что-то, что приближает тебя к цели.",
        "Успех — это не конечная точка, а путь.",
        "Сделай сегодня шаг, который завтра поблагодарит себя.",
        "Маленькие шаги ведут к большим достижениям.",
        "Верь, действуй, достигай.",
        "Сосредоточься на своих целях и двигайся вперед.",
        "Ничто не заменит настойчивость.",
        "Ты творишь свою реальность.",
        "Каждое усилие приближает к мечте.",
        "Будущее создаётся сегодня.",
        "Смелость начинается с маленьких шагов.",
        "Сохраняй позитив, и все получится.",
        "52",
        "Не откладывай на завтра то, что можешь отложить на послезавтра.",
        "Твоя настойчивость приведет тебя к успеху.",
        "Верь в свои мечты и иди к ним несмотря ни на что.",
        "Каждое препятствие — это возможность стать сильнее."
    ];
    function getRandomQuote() {
        return quotes[Math.floor(Math.random() * quotes.length)];
    }
    const onOpen = vscode.workspace.onDidOpenTextDocument(() => {
        const randomQuote = getRandomQuote();
        vscode.window.showInformationMessage(randomQuote);
    });
    context.subscriptions.push(onOpen);
    const showQuoteCommand = vscode.commands.registerCommand('quote.helloWorld', () => {
        const randomQuote = getRandomQuote();
        vscode.window.showInformationMessage(randomQuote);
    });
    context.subscriptions.push(showQuoteCommand);
}
function deactivate() { }
//# sourceMappingURL=extension.js.map