// FIRST ITEM


var Item1name = prompt("Enter your First Item");
var item1Price = +prompt("Enter First Item Price");
var Item1quantity = +prompt("Enter Your First Item  Quantity");


var subTotal1 = item1Price * Item1quantity;
var discountPercent1 = 0; // Number rakhein taake calculation ho sake

if (subTotal1 >= 10000) {
    discountPercent1 = 20;
} else if (subTotal1 >= 5000) {
    discountPercent1 = 10;
} else if (subTotal1 >= 3000) {
    discountPercent1 = 5;
} else {
    discountPercent1 = 0;
}

var discountAmount1 = (subTotal1 * discountPercent1) / 100;
var finalBill1 = subTotal1 - discountAmount1;


// SECOND ITEM

var  secondItemName = prompt("Enter Your Second Item")
var  secondItemPrice = +prompt("Enter Second Item Price");
var secondItemQuantity = +prompt("Enter Your Second Item Quantity"); 


var subTotal2 = secondItemPrice * secondItemQuantity
var discountPercent2 = 0;

if (subTotal2 >= 10000) {
    discountPercent2 = 20;
} else if (subTotal2 >= 5000) {
    discountPercent2 = 10;
} else if (subTotal2 >= 3000) {
    discountPercent2 = 5;
} else {
    discountPercent2 = 0;
}


var discountAmount2 = (subTotal2 * discountPercent2) / 100;
var finalBill2 = subTotal2 - discountAmount2;

// THIRD ITEM



var  thirdItemName = prompt("Enter Your Third Item")
var  thirdItemPrice = +prompt("Enter Third Item Price");
var thirdItemQuantity = +prompt("Enter Your Third Item Quantity"); 


var subTotal3 = thirdItemPrice * thirdItemQuantity
var discountPercent3 = 0;

if (subTotal3 >= 10000) {
    discountPercent3 = 20;
} else if (subTotal3 >= 5000) {
    discountPercent3 = 10;
} else if (subTotal3 >= 3000) {
    discountPercent3 = 5;
} else {
    discountPercent3 = 0;
}


var discountAmount3 = (subTotal3 * discountPercent3) / 100;
var finalBill3 = subTotal3 - discountAmount3;


var totalAmount = finalBill1 + finalBill2 + finalBill3

document.writeln(`
   <table border='1' width='70%' align='center' style='border-collapse: collapse; text-align: center;'>
          <tr>
              <th> Item name  </th>
              <th> Item Price  </th>
              <th> Item  Quantity </th>
              <th> Sub-Total  </th>
              <th> Discount%  </th>
              <th> Discount Amount  </th>
              <th> Final Bill  </th>
              
          </tr>

                

          <tr>
                 <td> ${Item1name} </td>
                 <td> ${item1Price} </td>
                 <td> ${Item1quantity} </td>
                 <td> ${subTotal1} </td>
                 <td> ${discountPercent1}% </td>
                 <td> ${discountAmount1} </td>
                 <td> <b> ${finalBill1.toFixed(2)} </b> </td>
          </tr>
 
            

         <tr>
                 <td> ${secondItemName} </td>
                 <td> ${secondItemPrice} </td>
                 <td> ${secondItemQuantity} </td>
                 <td> ${subTotal2} </td>
                 <td> ${discountPercent2}% </td>
                 <td> ${discountAmount2} </td>
                 <td> <b> ${finalBill2.toFixed(2)} </b> </td>
          </tr>  

                

               <tr>
                 <td> ${thirdItemName} </td>
                 <td> ${thirdItemPrice} </td>
                 <td> ${thirdItemQuantity} </td>
                 <td> ${subTotal3} </td>
                 <td> ${discountPercent3}% </td>
                 <td> ${discountAmount3} </td>
                 <td> <b> ${finalBill3.toFixed(2)} </b> </td>
          </tr>    

             <tr>
                  <td colspan="6" style="text-align: right; padding-right: 10px;">  <b>  Total  </b> </td>
                  <td> <b> ${totalAmount.toFixed(2)}  </b> </td>

             </tr>


     </table>
`);