// pages/edit/edit.js
const {
detail,
option,
update,
add,
list,
follow,
faceMatch,
session,
rubbish,
baiduIdentify
} = require("../../api/index.js")

const des = require('../../utils/des.js')
const utils = require("../../utils/index.js")

Page({

/**
* 页面的初始数据
*/
data: {
imgIcon: "../../static/upload.png",
editStatus: false,
baseURL:'',
sessionReadArr:[],

detailList: null,
id: "",
cross:"",
ruleForm:{},
userid:getApp().globalData.userInfo.id,
userInfo:getApp().globalData.userInfo,
ro:{
},

dingdanbianhao:"",
renwumingcheng:"",
qujiandifang:"",
songdadifang:"",
baochou:"",
zhanghao:"",
xingming:"",
shouji:"",
dingdanzhuangtaiList:"已完成,已取消".split(','),
dingdanzhuangtaiIndex:null,
jieshoushijian:"请选择时间",
showjieshoushijian:false,
jiedanrenzhanghao:"",
jiedanrenxingming:"",
lianxifangshi:"",
},


/**
* 生命周期函数--监听页面加载
*/
async onLoad(options) {
let userid
if (options?.id) {
this.setData({
editStatus: true
})


}
if(!this.data.userid){
let nowTable = wx.getStorageSync("nowTable");
const res = await session(nowTable)
getApp().globalData.userInfo=res?.data
userid = res?.data.id
}
let baseURL =wx.getStorageSync('baseURL') + '/'
const id = getApp().globalData.detailId
this.setData({
userid,
refid:id,
baseURL
})
//人脸识别
this.setData({
dingdanzhuangtaiList:  "已完成,已取消".split(',')
})



let  ro=this.data.ro
if(options?.cross){
var obj = wx.getStorageSync('crossObj');
let refobjempty={}
for (var o in obj){

if(o=='dingdanbianhao'){
refobjempty["dingdanbianhao"]=obj[o]
ro.dingdanbianhao = true;
continue;
}else{
refobjempty["dingdanbianhao"]=this.getUUID()
}


if(o=='renwumingcheng'){
refobjempty["renwumingcheng"]=obj[o]
ro.renwumingcheng = true;
continue;
}else{
}


if(o=='qujiandifang'){
refobjempty["qujiandifang"]=obj[o]
ro.qujiandifang = true;
continue;
}else{
}


if(o=='songdadifang'){
refobjempty["songdadifang"]=obj[o]
ro.songdadifang = true;
continue;
}else{
}


if(o=='baochou'){
refobjempty["baochou"]=obj[o]
ro.baochou = true;
continue;
}else{
}


if(o=='zhanghao'){
refobjempty["zhanghao"]=obj[o]
ro.zhanghao = true;
continue;
}else{
}


if(o=='xingming'){
refobjempty["xingming"]=obj[o]
ro.xingming = true;
continue;
}else{
}


if(o=='shouji'){
refobjempty["shouji"]=obj[o]
ro.shouji = true;
continue;
}else{
}


if(o=='dingdanzhuangtai'){
refobjempty["dingdanzhuangtai"]=obj[o]
ro.dingdanzhuangtai = true;
continue;
}else{
}


if(o=='jieshoushijian'){
refobjempty["jieshoushijian"]=obj[o]
ro.jieshoushijian = true;
continue;
}else{
}


if(o=='jiedanrenzhanghao'){
refobjempty["jiedanrenzhanghao"]=obj[o]
ro.jiedanrenzhanghao = true;
continue;
}else{
}


if(o=='jiedanrenxingming'){
refobjempty["jiedanrenxingming"]=obj[o]
ro.jiedanrenxingming = true;
continue;
}else{
}


if(o=='lianxifangshi'){
refobjempty["lianxifangshi"]=obj[o]
ro.lianxifangshi = true;
continue;
}else{
}


}
let  statusColumnName=wx.getStorageSync('statusColumnName');
statusColumnName=statusColumnName.replace('[',"").replace(']',"");
this.setData({
ro,
cross:options?.cross,
statusColumnName
})
this.setData(refobjempty)
}

if(id){
// 如果上一级页面传递了id，获取改id数据信息
const   data=getApp().globalData.detailList
const  def_9= null  ;
this.data.dingdanzhuangtaiList.map((v, index) => {
if (v == data.dingdanzhuangtai|| (v == def_9 && def_9 !=null)) {
this.setData({
dingdanzhuangtaiIndex: index,
dingdanzhuangtai: v
})
}else if (this.data.dingdanzhuangtaiList.length == 1) {
this.setData({
dingdanzhuangtaiIndex: 0,
dingdanzhuangtai: v,
dingdanzhuangtaiList:[def_9]
})
}
})




const url = wx.getStorageSync("baseURL") + "/"
const detailList = data
let  objtemp= {
detailList,
'ro.dingdanbianhao':true,
dingdanbianhao: data.dingdanbianhao ? data.dingdanbianhao  : this.getUUID(),
renwumingcheng: data.renwumingcheng,
qujiandifang: data.qujiandifang,
songdadifang: data.songdadifang,
baochou: data.baochou,
zhanghao: data.zhanghao,
xingming: data.xingming,
shouji: data.shouji,
jieshoushijian:utils.getCurrentDate("yMDhms"),
jiedanrenzhanghao: data.jiedanrenzhanghao,
lianxifangshi: data.lianxifangshi,
ispay: '未支付',

}
this.setData(objtemp);

//ss读取
let h = this.data
let c = this.data
this.setData({
});

}else {
this.setData({
dingdanbianhao: this.getUUID(),
})
}



// ss读取
let sessionReadArr=[]
let jiedanrenzhanghao= getApp().globalData.userInfo.zhanghao
if(jiedanrenzhanghao){
ro.jiedanrenzhanghao=true
this.setData({
jiedanrenzhanghao,
})
}

sessionReadArr.push('jiedanrenzhanghao')
let jiedanrenxingming= getApp().globalData.userInfo.xingming
if(jiedanrenxingming){
ro.jiedanrenxingming=true
this.setData({
jiedanrenxingming,
})
}

sessionReadArr.push('jiedanrenxingming')
let lianxifangshi= getApp().globalData.userInfo.shouji
if(lianxifangshi){
ro.lianxifangshi=true
this.setData({
lianxifangshi,
})
}

sessionReadArr.push('lianxifangshi')
ro.dingdanzhuangtai=true

this.setData({
cross:options?.cross,
ro,
id,
sessionReadArr

})



},

getUUID () {
return new Date().getTime();
},
onUnload: function () {
console.log('页面被卸载，执行销毁操作');
},
onShow() {










this.setData({
jieshoushijian:utils.getCurrentDate("yMDhms")
})





},













































































async dingdanzhuangtaiChange(e) {
const selectedIndex = e.detail.value;
let  dingdanzhuangtai=this.data.dingdanzhuangtaiList[selectedIndex]
this.setData({
dingdanzhuangtaiIndex: selectedIndex,
dingdanzhuangtai
});
},








onjieshoushijianTap(){
this.setData({
showjieshoushijian: true,
})

},
jieshoushijianTap(e) {
this.setData({
jieshoushijian: e.detail.data
})

let c = this.data;
let h = this.data;


},






































async submit() {
let that = this
var query = wx.createSelectorQuery();










if(this.data.jieshoushijian?.includes("请选择") || this.data.jieshoushijian==""){
wx.showToast({
icon: "none",
title: `接受时间不能为空`,
})
return
}











const baseURL = wx.getStorageSync('baseURL') + "/"
const regex = new RegExp(baseURL, "g");
const obj={
dingdanbianhao: this.data. dingdanbianhao,
renwumingcheng: this.data. renwumingcheng,
qujiandifang: this.data. qujiandifang,
songdadifang: this.data. songdadifang,
baochou: this.data. baochou,
zhanghao: this.data. zhanghao,
xingming: this.data. xingming,
shouji: this.data. shouji,
dingdanzhuangtai: this.data. dingdanzhuangtai,
jieshoushijian: this.data. jieshoushijian,
jiedanrenzhanghao: this.data. jiedanrenzhanghao,
jiedanrenxingming: this.data. jiedanrenxingming,
lianxifangshi: this.data. lianxifangshi,
ispay: this.data.ispay ? this.data.ispay : "未支付",
}
const detailId= getApp().globalData.detailId
const tableName= `jieshourenwu`

//跨表计算判断
var obj2;
var  ruleForm=obj
obj2 = ruleForm
this.data.refid==""? ruleForm['refid']= getApp().globalData.detailId:""
ruleForm['userid']=getApp().globalData.userInfo.id
var userInfo=getApp().globalData.userInfo


const sessionReadArr=this.data.sessionReadArr
const phonePattern = /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
const mobilePattern = /^(?:\+?86)?1[3-9]\d{9}$/;
const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const idPattern = /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[1-2]\d|3[0-1])\d{3}[\dxX]$/;
const urlPattern = /^(http|https):\/\/[\w\-]+(\.[\w\-]+)+[/#?]?.*$/;


































































const valueshouji = this.data.shouji;

if (!mobilePattern.test(valueshouji)) {
wx.showToast({
icon: "none",
title: `手机应输入手机格式`,
})
return
}












if(this.data.dingdanzhuangtaiList[this.data.dingdanzhuangtaiIndex]==undefined ){
wx.showToast({
icon: "none",
title: `订单状态不能为空`,
})
return
}

































const valuelianxifangshi = this.data.lianxifangshi;

if (!mobilePattern.test(valuelianxifangshi)) {
wx.showToast({
icon: "none",
title: `联系方式应输入手机格式`,
})
return
}



















//更新跨表属性
var crossuserid;
var crossrefid;
var crossoptnum;

if(this.data.cross) {
wx.setStorageSync('crossCleanType', true);
var statusColumnName = wx.getStorageSync('statusColumnName');
var statusColumnValue = wx.getStorageSync('statusColumnValue');
if (statusColumnName != '') {
obj2 = wx.getStorageSync('crossObj');
if (!statusColumnName.startsWith("[")) {
for (var o in obj2) {
if (statusColumnName.includes(o)){
obj2[o] = statusColumnValue;
}

}
var table = wx.getStorageSync('crossTable');
await update(table, obj2)
} else {

crossuserid =getApp().globalData.userInfo.id
crossrefid =  this.data.id
crossoptnum = wx.getStorageSync('statusColumnName');
crossoptnum = crossoptnum.replace(/\[/, "").replace(/\]/, "");
}
}
}
this.data.cross ? (crossrefid = this.data.id, crossuserid =this.data.userid) : ""

if(crossrefid && crossuserid) {
ruleForm['crossuserid'] = this.data.userid
ruleForm['crossrefid'] =this.data.id

this.setData({
ruleForm
})
let params = {
page: 1,
limit: 10,
crossuserid: crossuserid,
crossrefid: crossrefid,
}
const tips = wx.getStorageSync('tips')
let corssRes = await list(`jieshourenwu`, params)
crossoptnum = wx.getStorageSync('statusColumnName');
crossoptnum = crossoptnum.match(/\d+/g);
if (corssRes.data.total >= parseInt(crossoptnum)) {
wx.showToast({
icon: "none",
title: tips,
})
wx.removeStorageSync('crossCleanType');
return ;
}
else {


//跨表计算















if (ruleForm.id ) {
await update(`jieshourenwu`, ruleForm)
}
else {
await add(`jieshourenwu`, ruleForm)
}
}


}
else {


//跨表计算
if (ruleForm.id || this.data.editStatus) {
this.data.editStatus?ruleForm['id']= getApp().globalData.detailId:""
await update(`jieshourenwu`, ruleForm)
}
else {
await add(`jieshourenwu`, ruleForm)
}
}
getApp().globalData.editorContent=''
wx.showToast({
title: '提交成功',
icon: "none"
})
const preId = getApp().globalData.detailId

if(table){
let res = await detail(table, preId)
if(res.code==0){
getApp().globalData.detailList = res.data
}

}



wx.navigateBack({
delta: 1,
complete: () => {
// 触发事件通知，传递需要更新的数据
const pages = getCurrentPages();
if (pages.length >= 1) {
const prePage = pages[pages.length - 1];
prePage.onLoad(); //
}
}
})













},
onHide() {

},

/**
* 生命周期函数--监听页面卸载
*/
onUnload() {

},


/**
* 页面相关事件处理函数--监听用户下拉动作
*/
onPullDownRefresh() {

},

/**
* 页面上拉触底事件的处理函数
*/
onReachBottom() {

},

/**
* 用户点击右上角分享
*/
onShareAppMessage() {

}
})