export const encrypt = (str, secret) => {
    const refCharSet =',_.-=><*:!(){}[]0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
    const refCharArray = refCharSet.split('')

    let shiftStrSet = secret.split('.')

    let encryptedStr = '';
    // cipher
    for (let i = 0; i < str.length; i++) {

        let shift = shiftStrSet[0][i % shiftStrSet[0].length].charCodeAt(0);
        shift = shift >= 48 && shift <= 57 ? shift - 48 : shift % refCharSet.length

        let index = refCharArray.indexOf(str.charAt(i))

        if (index > -1) {
            encryptedStr += refCharArray[(index + shift) % refCharSet.length];
        } else {
            encryptedStr += str.charAt(i);
        }
    }

    for (let sss=1; sss<shiftStrSet.length; sss++) {
        //scramble
        let charArray = encryptedStr.split('');

        for (let i = 0; i < encryptedStr.length; i++) {
            let shift = shiftStrSet[sss][i % shiftStrSet[sss].length].charCodeAt(0);

            let newIndex = shift >= 48 && shift <= 57 ? shift - 48 : shift % encryptedStr.length;

            [charArray[i], charArray[newIndex]] = [charArray[newIndex], charArray[i]];
        }

        encryptedStr = charArray.join('');
    }

    return encryptedStr
}

export const convertToLocalDateTime = input => {
    const date = new Date(input);
    const options = {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: 'numeric',
        minute: 'numeric',
        hour12: true
    };
    const formattedDate = date.toLocaleString('en-US', options);
    const [datePart, timePart] = formattedDate.split(', ');
    const [month, day, year] = datePart.split('/');
    return `${timePart}, ${day}-${month}-${year}`;
}


export const formatAppSettings = (allSettings, appSettingsKeys) => {
    const appSettings = {}
    allSettings
        .filter(item => appSettingsKeys.includes(item.key))
        .forEach(item => {
            if(item?.value){
                appSettings[item.key] = JSON.parse(item.value)
            }
        })

    return appSettings
}