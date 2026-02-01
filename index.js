const addBtn = document.querySelectorAll('.desc-btn');
const totalEl = document.getElementById('total');
const orderCards = document.getElementById('order-card');
let totalPrice = 0;

addBtn.forEach((item) => {
    item.addEventListener('click', (e) => {
        let id = e.target.dataset.id;
        let idExist = orderCards.querySelector(`.order[data-id ="${id}"]`)
        const card = e.target.closest('.card')
        const img = card.querySelector(".card-img img").src;
        const name = card.querySelector(".text").textContent;
        const pricetext = card.querySelector('.number').textContent;
        const price = Number(pricetext.replace('$', ''))

        // order yaratildi
        let order = document.createElement('div');
        order.classList.add('order');
        order.classList.add('row');
        order.setAttribute('data-id', id)
        // order borligini tekshirish
        if (idExist) {
            let repeatEl = idExist.querySelector('.repeat');
            let numberEl = idExist.querySelector('.order-number');

            let count = Number(repeatEl.textContent);
            count++;
            repeatEl.textContent = count;

            let priceEl = Number(numberEl.textContent.replace("$", ""));
            numberEl.textContent = `$${(priceEl + price).toFixed(2)}`;
            totalPrice += price;
            totalEl.textContent = `${totalPrice.toFixed(2)}`
            return
        }
        
        // order img yasaldi
        let orderImg = document.createElement('div')
        orderImg.classList.add('order-img')
        let orderImage = document.createElement('img');
        orderImage.src = img
        orderImage.classList.add('img-order')
        orderImg.appendChild(orderImage)

        // order description yaratildi
        let orderDesc = document.createElement('div')
        orderDesc.classList.add('order-desc');
        let spanname = document.createElement('span');
        spanname.classList.add('text');
        spanname.textContent = name
        let repeat = document.createElement('span');
        repeat.classList.add('repeat');
        repeat.textContent = "1"
        let number = document.createElement('span');
        number.classList.add('order-number');
        number.textContent = `$${price}`
        let removeBtn = document.createElement('button');
        removeBtn.classList.add('order-btn');
        removeBtn.textContent = 'Remove';
        
        removeBtn.addEventListener('click', (e) => {
            let removeOrder = e.target.closest('.order');
            let removeRepeat = removeOrder.querySelector('.repeat');
            let count = Number(removeRepeat.textContent);
            let removeNumber = removeOrder.querySelector('.order-number');
           let currentPrice = Number(removeNumber.textContent.replace('$', ""));
           
           if(count > 1){
            count--;
            removeRepeat.textContent = count;
            removeNumber.textContent =`$${(currentPrice - price).toFixed(2)}`;
              totalPrice -= price;
           }else{
            removeOrder.remove()
              totalPrice -= price;
           }
            totalEl.textContent = `${totalPrice.toFixed(2)}`
        })


        // order desc ga append qilindi
        orderDesc.appendChild(spanname);
        orderDesc.appendChild(repeat);
        orderDesc.appendChild(number);
        orderDesc.appendChild(removeBtn);



        // orderga append qilindi
        order.appendChild(orderImg);
        order.appendChild(orderDesc);

        // order - cards ga append qilindi
        orderCards.appendChild(order)

        totalPrice += price;
        totalEl.textContent = `$${totalPrice.toFixed(2)}`;
    })
})
