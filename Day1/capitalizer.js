function capitalizerTool(inputSentence) {
        let upperCaseSentence = "";

        for (let index = 0; index < inputSentence.length; index++) {
           let extractedCharacter = inputSentence.charAt(index);

            if (extractedCharacter >= 'a' && extractedCharacter <= 'z') {
                let upperCase = String.fromCharCode(extractedCharacter.charCodeAt(0) - 32);
                upperCaseSentence += upperCase;
            } else {
                upperCaseSentence += extractedCharacter;
            }
        }
        return upperCaseSentence;

    }

const capitalizedResult = capitalizerTool("The lord is good");
console.log(capitalizedResult);
