export interface ITopCategory {
    id: string;       
    title: string;       
    icon: string;        
}
  export type MonthName =
    | "January" | "February" | "March" | "April" | "May" | "June"
    | "July" | "August" | "September" | "October" | "November" | "December";
  
 
  export interface IExpensesInfo {
    month: MonthName;
    total: string;      
    segments: number[]; 
  }


  export interface ICardHistoryItem {
    id: number;          
    title: string;      
    category: string;    
    price: number;
    date: string;        
    url?: string;        
  }
  
  export type CardType = "Debit" | "Virtual";
  
  export interface ICard {
    id: string;                 
    type: CardType;             
    balance: number;
    last4: string;              
    expenses: IExpensesInfo;    
    history: ICardHistoryItem[];
  }
  
  export type ProgressColors = string[];
  