namespace dem;
using { } from '@sap/cds/common';
entity Prod{
    key ID : Integer;
    Name : localized String;
    Price : Decimal(9,2);
    orders: Association to many ord on orders.ProductID = ID;
}
entity ord{
    key OrderID : Integer;
    OrderDate : Date;
    ProductID : Integer;
    Quantity : Integer;
    TotalAmount : Decimal(9, 2);
    
}