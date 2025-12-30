using dem from '../db/product';
service prodservice {
entity products as projection on dem.Prod;
entity orders as projection on dem.ord;
   
}