

// export class GlobalFn {
//   static showGlobalMessage(): string {
//     return "This is a global message from GlobalFn!";
//   }

//   static formatDate(date: Date): string {
//     return date.toISOString();
//   }

//   static generateUniqueId(): string {
//     return Math.random().toString(36).substring(2, 15);
//   }

//   static cleanString(s: string): string {

//     //str_replace(array('<', '>', '{', '}', '[', ']', '`'), '', $string);
//     // above is a PHP function to remove certain characters from a string 
//     // implementing a similar function in TypeScript
//     return s.replace(/<|>|{|}|\[|\]|`/g, '');
//   }

//   static generateUsername(fullname: string): string {
//     // Generate a username by cleaning the string and appending a random number
//     const cleanedName = this.cleanString(name);
//     const randomSuffix = Math.floor(Math.random() * 1000);
//     return `${cleanedName}_${randomSuffix}`;
//   }
// }