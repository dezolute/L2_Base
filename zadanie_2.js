function ipv4Parser(ip, mask){
    let ip_arr = ip.split('.')
    let mask_arr = mask.split('.')
    let user_arr = []
    for (let i = 0; i < ip_arr.length; i++) {
        let bit = parseInt(ip_arr[i]) & parseInt(mask_arr[i])
        user_arr.push(parseInt(ip_arr[i]) - bit)
        if (user_arr[i] !== 0) {
            ip_arr[i] = parseInt(ip_arr[i]) - user_arr[i]
        }
    }
    let user_str = user_arr.toString()
    let ip_str = ip_arr.toString()
    return [ip_str.replaceAll(',', '.'), user_str.replaceAll(',', '.')]
}
