$(document).ready(function(){
    $('.add-to-cart').click(function(){
        // alert("Hello")
        let id = $(this).data('id');
        let name = $(this).data('name');
        let price = $(this).data('price');
        console.log(id, name, price);

        let item = {
            id: id,
            name: name,
            price: price,
            qty: 1
        }

        let status = false;

        let itemData = localStorage.getItem("item-shops");
        let itemArray;
        if(itemData == null) {
            itemArray = [];
        }else {
            itemArray = JSON.parse(itemData);
        }

        $.each(itemArray, function(i, v){
            console.log(v.id);
            if (id == v.id) {
                v.qty++;
                status = true;
            }
        })

        if (status == false) {
            itemArray.push(item);
        }

        let itemString = JSON.stringify(itemArray);
        localStorage.setItem('item-shops',itemString);

        count();
   })

   count();

   function count() {
    let itemData = localStorage.getItem('item-shops');
    if(itemData) {
        let itemArray = JSON.parse(itemData);
        let count = 0;
        $.each(itemArray, function(i,v){
            if(itemArray != 0) {
                count += Number(v.qty);
                $('#count_item').text(count);
            }else {
                $('#count_item').text('0');
            }
        })
    }
    
   }
})