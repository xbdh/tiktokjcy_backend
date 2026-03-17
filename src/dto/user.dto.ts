import { UserAuthToken } from "src/entry/user.auth.token.entity";

export class UserDto {
  id?: string;
  identity?: string;
  //isDummy?: boolean;
  fullname?: string;
  username?: string;
  userEmail?: string;
//   mobileCountryCode?: string;
//   userMobileNo?: string;
  profilePhoto?: string;
  loginMethod?: string;
  device?: string;
  deviceToken?: string;
  
  // 通知设置
//   notifyPostLike?: number;
//   notifyPostComment?: number;
//   notifyFollow?: number;
//   notifyMention?: number;
//   notifyGiftReceived?: number;
//   notifyChat?: number;
  
//   isVerify?: number;
  
//   // 隐私设置
//   whoCanViewPost?: number;
//   showMyFollowing?: number;
//   receiveMessage?: number;
  
//   // 钱包和积分
//   coinWallet?: number;
//   coinCollectedLifetime?: number;
//   coinGiftedLifetime?: number;
//   coinPurchasedLifetime?: number;
  
//   bio?: string;
  
  // 统计数据
  followerCount?: number;
  followingCount?: number;
  totalPostLikesCount?: number;
  
//   isFreez?: number;
  
//   // 地理位置
//   country?: string;
//   countryCode?: string;
//   region?: string;
//   regionName?: string;
//   city?: string;
//   lat?: number;
//   lon?: number;
//   timezone?: string;
  
//   appLastUsedAt?: string;
//   savedMusicIds?: string;
//   isModerator?: number;
//   createdAt?: string;
//   updatedAt?: string;
//   appLanguage?: string;
  
//   // 关系状态（动态计算字段）
  isFollowing?: boolean;
  followStatus?: number;
//   isBlock?: boolean;
  newRegister?: boolean;
  
  // 嵌套对象
    token?: UserAuthToken;
//   links?: LinkDto[];
//   followingIds?: number[];
//   stories?: StoryDto[];
}
// num? userId;
//   String? authToken;
//   String? updatedAt;
//   String? createdAt;
//   num? id;

// export class TokenDto {
//   id?: number;
//   userId?: number;
//   authToken?: string;
//   updatedAt?: string;
//   createdAt?: string;
// }