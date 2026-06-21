const CITIES = [
  {
    id: 'beijing',
    name: '北京',
    spots: [
      {
        id: 'gugong',
        name: '故宫',
        city: '北京',
        tags: ['国风', '古典', '宫廷'],
        theme: { from: '#C8102E', to: '#F5E6C8' },
        zones: ['太和殿区', '御花园区', '角楼区'],
        outfits: [
          {
            id: 'gj-o1',
            name: '故宫·盛世国风',
            season: ['春', '秋'],
            style: '国风',
            items: { top: '改良汉服上衣，深红或藏蓝色，立领盘扣', bottom: '马面裙，暗纹织锦，与上衣同色系', shoes: '绣花平底鞋或厚底汉服鞋', acc: '发簪+流苏耳环，手持团扇' },
            reason: '故宫红墙黄瓦的色调与国风服饰天然契合，深红/藏蓝与宫墙形成撞色又和谐的视觉效果，是小红书故宫穿搭的最高赞方案。'
          },
          {
            id: 'gj-o2',
            name: '故宫·新中式日常',
            season: ['春', '夏', '秋'],
            style: '复古',
            items: { top: '新中式衬衫，米白或浅卡其色，盘扣细节', bottom: '阔腿裤或半身裙，深色系', shoes: '乐福鞋或玛丽珍鞋', acc: '珍珠发夹+简约项链' },
            reason: '新中式比全套汉服更日常，不会显得过于隆重，米白色系与故宫石板地面和白色汉白玉栏杆形成干净的对比。'
          },
          {
            id: 'gj-o3',
            name: '故宫·冬日宫廷',
            season: ['冬'],
            style: '国风',
            items: { top: '旗袍式棉服或斗篷外套，酒红或墨绿色', bottom: '内搭打底裤', shoes: '厚底靴子，深色系', acc: '毛领围巾+暖色系手套' },
            reason: '冬天故宫有雪景加持，酒红色棉服与红墙白雪形成绝美色彩对比，是故宫冬季打卡的经典搭配。'
          }
        ],
        poses: [
          {
            id: 'gj-p1',
            name: '角楼倒影',
            zone: '角楼区',
            people: '单人',
            desc: '站在护城河边，侧身面向角楼方向，低头看向水面，双手自然垂落或轻握衣角。利用水面倒影与角楼实景形成上下对称构图。',
            composition: { direction: '竖构图', ratio: '人物占下方1/3，角楼及倒影占上方2/3', angle: '平拍，与水面齐平视角效果最佳' }
          },
          {
            id: 'gj-p2',
            name: '红墙走廊',
            zone: '太和殿区',
            people: '单人',
            desc: '站在红墙长廊中间，面朝镜头或侧身行走，一手轻扶墙面，视线望向远处廊道尽头。利用红墙形成强烈的透视线条。',
            composition: { direction: '竖构图', ratio: '人物居中，红墙延伸至画面两侧', angle: '平拍，人物全身入镜' }
          },
          {
            id: 'gj-p3',
            name: '御花园回眸',
            zone: '御花园区',
            people: '单人',
            desc: '走在御花园石板路上，走出几步后回头，嘴角微扬，眼神自然，不需要刻意摆pose，抓拍回眸瞬间效果最自然。',
            composition: { direction: '竖构图', ratio: '人物占画面1/2，背景古树和亭台虚化', angle: '平拍或略微仰拍，突出人物' }
          },
          {
            id: 'gj-p4',
            name: '太和殿广场',
            zone: '太和殿区',
            people: '多人',
            desc: '多人站在太和殿前广场，背对镜头，面朝太和殿，间距均匀，可以做出指向太和殿的手势或并肩站立。',
            composition: { direction: '横构图', ratio: '人物占画面下方1/4，太和殿占主体', angle: '平拍，展现广场纵深感' }
          },
          {
            id: 'gj-p5',
            name: '角楼窗格',
            zone: '角楼区',
            people: '单人',
            desc: '站在角楼附近的红色窗格前，侧身靠墙，一手轻触窗格，低头或望向远处，利用窗格的几何图案作为前景框架。',
            composition: { direction: '竖构图', ratio: '人物占画面中间1/2，窗格作为前景虚化', angle: '平拍' }
          }
        ]
      },
      {
        id: 'yiheyuan',
        name: '颐和园',
        city: '北京',
        tags: ['皇家园林', '湖景', '古典'],
        theme: { from: '#4A7FB5', to: '#C8E6C9' },
        zones: ['昆明湖区', '长廊区', '十七孔桥'],
        outfits: [
          {
            id: 'yhy-o1',
            name: '颐和园·湖畔汉服',
            season: ['春', '秋'],
            style: '国风',
            items: { top: '齐胸汉服或对襟上衣，浅蓝或粉绿色', bottom: '飘逸长裙，同色系或渐变色', shoes: '绣花鞋或平底凉鞋', acc: '发带+流苏发饰，手持油纸伞' },
            reason: '昆明湖的蓝绿色调与浅蓝、粉绿汉服完美融合，油纸伞在湖边的倒影是颐和园最经典的打卡画面。'
          },
          {
            id: 'yhy-o2',
            name: '颐和园·清新学院',
            season: ['春', '夏'],
            style: '清新',
            items: { top: '白色衬衫或浅色针织衫', bottom: 'A字半身裙，碎花或纯色', shoes: '小白鞋或草编鞋', acc: '草帽+布袋包' },
            reason: '春夏颐和园绿意盎然，清新学院风与园林环境相得益彰，白色系在绿色背景下非常出片。'
          },
          {
            id: 'yhy-o3',
            name: '颐和园·秋日复古',
            season: ['秋'],
            style: '复古',
            items: { top: '复古格纹西装或毛呢外套，棕色或墨绿色', bottom: '高腰阔腿裤或半身裙', shoes: '厚底乐福鞋', acc: '贝雷帽+皮质小包' },
            reason: '秋天颐和园银杏变黄，复古棕色系与金黄色银杏叶形成温暖的秋日色调，是颐和园秋季打卡的最佳穿搭。'
          }
        ],
        poses: [
          {
            id: 'yhy-p1',
            name: '十七孔桥漫步',
            zone: '十七孔桥',
            people: '单人',
            desc: '站在十七孔桥上，侧身行走姿态，一手轻扶桥栏，望向昆明湖远处，裙摆随风飘动效果最佳，可请同伴在桥头拍摄。',
            composition: { direction: '竖构图', ratio: '人物占画面1/3，桥身延伸至远处', angle: '平拍，展现桥的弧度' }
          },
          {
            id: 'yhy-p2',
            name: '长廊彩绘',
            zone: '长廊区',
            people: '单人',
            desc: '站在长廊中间，背对镜头，面朝长廊延伸方向，双手自然垂落，利用长廊彩绘顶棚和红色廊柱形成强烈的透视感。',
            composition: { direction: '竖构图', ratio: '人物居中偏小，长廊透视线为主体', angle: '平拍' }
          },
          {
            id: 'yhy-p3',
            name: '湖边撑伞',
            zone: '昆明湖区',
            people: '单人',
            desc: '站在昆明湖边，侧身撑起油纸伞，微微低头，视线看向湖面，裙摆自然散开。选择有倒影的平静水面处拍摄效果最佳。',
            composition: { direction: '竖构图', ratio: '人物与倒影各占一半', angle: '平拍，与水面齐平' }
          }
        ]
      },
      {
        id: 'tiantan',
        name: '天坛公园',
        city: '北京',
        tags: ['古典', '对称', '古柏'],
        theme: { from: '#1B5E20', to: '#E8D5B7' },
        zones: ['祈年殿区', '回音壁', '古柏林道'],
        outfits: [
          {
            id: 'tt-o1',
            name: '天坛·国风素雅',
            season: ['春', '秋'],
            style: '国风',
            items: { top: '素色汉服上衣，白色或浅灰色', bottom: '深色马面裙，藏青或墨绿', shoes: '绣花平底鞋', acc: '简约发簪，无过多装饰' },
            reason: '天坛建筑以蓝色琉璃瓦和白色石台为主，素雅的国风穿搭不会抢夺建筑的视觉焦点，反而更显庄重和谐。'
          },
          {
            id: 'tt-o2',
            name: '天坛·清晨文艺',
            season: ['春', '夏', '秋'],
            style: '清新',
            items: { top: '宽松亚麻衬衫，米白或浅绿色', bottom: '直筒裤或阔腿裤', shoes: '帆布鞋或乐福鞋', acc: '帆布包+简约手表' },
            reason: '清晨天坛人少光线好，文艺休闲风与古柏林道的氛围相符，亚麻材质在晨光下质感很好。'
          },
          {
            id: 'tt-o3',
            name: '天坛·冬日暖意',
            season: ['冬'],
            style: '复古',
            items: { top: '驼色或棕色大衣，宽松版型', bottom: '深色打底裤或半身裙', shoes: '短靴', acc: '格纹围巾+皮手套' },
            reason: '冬天天坛古柏苍翠，驼色大衣与古柏的深绿形成温暖对比，简洁的廓形在对称构图中更显利落。'
          }
        ],
        poses: [
          {
            id: 'tt-p1',
            name: '祈年殿正对称',
            zone: '祈年殿区',
            people: '单人',
            desc: '站在祈年殿正前方中轴线上，背对镜头，面朝祈年殿，双臂自然垂落或微微展开，利用建筑的完美对称构图。',
            composition: { direction: '竖构图', ratio: '人物占画面下方1/5，祈年殿占主体', angle: '平拍，人物与建筑在同一中轴线' }
          },
          {
            id: 'tt-p2',
            name: '古柏林道漫步',
            zone: '古柏林道',
            people: '单人',
            desc: '走在古柏林荫道上，侧身行走，一手轻触古柏树干，仰头望向树冠，利用古柏形成的天然绿色隧道作为背景。',
            composition: { direction: '竖构图', ratio: '人物居中，古柏在两侧形成框架', angle: '略微仰拍，展现古柏高度' }
          },
          {
            id: 'tt-p3',
            name: '石阶坐姿',
            zone: '祈年殿区',
            people: '单人',
            desc: '坐在祈年殿台阶侧边，侧身坐，双腿自然弯曲，一手撑地，另一手放在膝上，望向远处，背景是汉白玉栏杆。',
            composition: { direction: '竖构图', ratio: '人物占画面1/2，台阶和栏杆为背景', angle: '平拍' }
          }
        ]
      }
    ]
  },
  {
    id: 'shanghai',
    name: '上海',
    spots: [
      {
        id: 'waitan',
        name: '外滩',
        city: '上海',
        tags: ['复古', '都市', '夜景'],
        theme: { from: '#2C3E50', to: '#F39C12' },
        zones: ['外滩观景台', '南京东路口', '陈毅广场'],
        outfits: [
          {
            id: 'wt-o1',
            name: '外滩·都市复古',
            season: ['春', '秋'],
            style: '复古',
            items: { top: '复古格纹西装或风衣，卡其色或深棕色', bottom: '高腰直筒裤或半身裙', shoes: '粗跟踝靴', acc: '贝雷帽+皮质链条包' },
            reason: '外滩万国建筑群的欧式风格与复古西装/风衣天然契合，卡其色系在黄昏光线下非常显质感。'
          },
          {
            id: 'wt-o2',
            name: '外滩·夜间摩登',
            season: ['春', '夏', '秋'],
            style: '复古',
            items: { top: '黑色或深色修身上衣/小礼服', bottom: '阔腿裤或半身裙', shoes: '高跟鞋或尖头平底鞋', acc: '金色耳环+小巧手包' },
            reason: '夜晚外滩灯光璀璨，深色系服装与金色灯光形成强烈对比，摩登感十足，是外滩夜拍的经典搭配。'
          },
          {
            id: 'wt-o3',
            name: '外滩·清新日系',
            season: ['春', '夏'],
            style: '清新',
            items: { top: '白色或浅色衬衫，宽松版型', bottom: '碎花半身裙或阔腿裤', shoes: '小白鞋或凉鞋', acc: '草帽+帆布包' },
            reason: '白天外滩江风习习，清新日系风在蓝天白云背景下非常出片，与黄浦江的开阔感相符。'
          }
        ],
        poses: [
          {
            id: 'wt-p1',
            name: '江边回眸',
            zone: '外滩观景台',
            people: '单人',
            desc: '站在外滩护栏边，侧身靠栏，一手轻扶栏杆，回头望向镜头，背景是黄浦江对岸的陆家嘴三件套。',
            composition: { direction: '竖构图', ratio: '人物占画面1/3，陆家嘴天际线为背景', angle: '平拍' }
          },
          {
            id: 'wt-p2',
            name: '建筑仰拍',
            zone: '南京东路口',
            people: '单人',
            desc: '站在欧式建筑前，微微仰头，双手插兜或自然垂落，利用建筑的纵向线条拉伸身形。',
            composition: { direction: '竖构图', ratio: '人物占画面下方1/3，建筑向上延伸', angle: '略微仰拍' }
          },
          {
            id: 'wt-p3',
            name: '夜景剪影',
            zone: '外滩观景台',
            people: '双人',
            desc: '两人并肩站在护栏边，背对镜头，面朝陆家嘴方向，可以做出相互依靠或手牵手的动作，利用夜景灯光形成剪影效果。',
            composition: { direction: '横构图', ratio: '两人剪影占画面下方1/4，夜景为主体', angle: '平拍' }
          }
        ]
      },
      {
        id: 'yuyuan',
        name: '豫园',
        city: '上海',
        tags: ['江南', '古典', '国风'],
        theme: { from: '#5D4037', to: '#F9E4B7' },
        zones: ['大假山区', '荷花池', '九曲桥'],
        outfits: [
          {
            id: 'yy-o1',
            name: '豫园·江南水墨',
            season: ['春', '夏'],
            style: '国风',
            items: { top: '淡雅汉服或改良旗袍，水墨蓝或浅绿色', bottom: '飘逸长裙', shoes: '绣花鞋', acc: '发簪+荷包' },
            reason: '豫园荷花池和飞檐翘角的江南园林风格，与水墨色调的汉服完美融合，夏季荷花盛开时是最佳拍摄时机。'
          },
          {
            id: 'yy-o2',
            name: '豫园·复古旗袍',
            season: ['春', '秋'],
            style: '复古',
            items: { top: '改良旗袍，印花或纯色，中长款', bottom: '旗袍一体', shoes: '玛丽珍鞋或绣花鞋', acc: '盘发+珍珠耳环' },
            reason: '豫园的老上海氛围与旗袍天然契合，印花旗袍在古典建筑背景下既有历史感又不失时尚。'
          },
          {
            id: 'yy-o3',
            name: '豫园·新中式日常',
            season: ['春', '秋', '冬'],
            style: '国风',
            items: { top: '新中式盘扣上衣，米白或浅灰', bottom: '阔腿裤，深色系', shoes: '乐福鞋', acc: '简约发夹+小巧包包' },
            reason: '新中式日常穿搭在豫园既不会显得突兀，又比全套汉服更方便游览，适合全天游玩。'
          }
        ],
        poses: [
          {
            id: 'yy-p1',
            name: '九曲桥漫步',
            zone: '九曲桥',
            people: '单人',
            desc: '走在九曲桥上，侧身行走，一手轻扶桥栏，低头看向荷花池水面，裙摆随步伐飘动。',
            composition: { direction: '竖构图', ratio: '人物占画面1/2，荷花池和亭台为背景', angle: '平拍' }
          },
          {
            id: 'yy-p2',
            name: '飞檐框景',
            zone: '大假山区',
            people: '单人',
            desc: '站在飞檐翘角下方，仰头望向飞檐，双手自然垂落，利用飞檐的弧线作为天然画框。',
            composition: { direction: '竖构图', ratio: '人物居中，飞檐在上方形成弧形框架', angle: '仰拍' }
          },
          {
            id: 'yy-p3',
            name: '荷花池倒影',
            zone: '荷花池',
            people: '单人',
            desc: '站在荷花池边，侧身低头看向水面，一手轻触荷叶，利用水面倒影与人物形成对称构图。夏季荷花盛开时效果最佳。',
            composition: { direction: '竖构图', ratio: '人物与倒影各占一半', angle: '平拍，与水面齐平' }
          }
        ]
      },
      {
        id: 'wukanglu',
        name: '武康路',
        city: '上海',
        tags: ['法式', '梧桐', '文艺'],
        theme: { from: '#8D6E63', to: '#FFF9C4' },
        zones: ['武康大楼', '梧桐树道', '街边咖啡馆'],
        outfits: [
          {
            id: 'wkl-o1',
            name: '武康路·法式优雅',
            season: ['秋'],
            style: '复古',
            items: { top: '法式衬衫或针织开衫，米白或条纹', bottom: '高腰半身裙，棕色或墨绿', shoes: '玛丽珍鞋或踝靴', acc: '贝雷帽+小巧斜挎包' },
            reason: '秋天武康路梧桐叶变黄，法式穿搭与梧桐街道的欧式氛围完美契合，是武康路最经典的打卡穿搭。'
          },
          {
            id: 'wkl-o2',
            name: '武康路·文艺清新',
            season: ['春', '夏'],
            style: '清新',
            items: { top: '宽松白色T恤或条纹衫', bottom: '牛仔裤或碎花裙', shoes: '小白鞋', acc: '帆布包+太阳镜' },
            reason: '春夏武康路绿意盎然，清新休闲风与街道氛围相符，简单的穿搭反而更能突出街道本身的美感。'
          },
          {
            id: 'wkl-o3',
            name: '武康路·复古知性',
            season: ['秋', '冬'],
            style: '复古',
            items: { top: '格纹西装或毛呢大衣', bottom: '直筒裤或半身裙', shoes: '粗跟靴', acc: '复古眼镜框+皮质包' },
            reason: '武康大楼的圆弧形建筑与复古知性风格相得益彰，格纹元素与建筑的几何感形成呼应。'
          }
        ],
        poses: [
          {
            id: 'wkl-p1',
            name: '武康大楼转角',
            zone: '武康大楼',
            people: '单人',
            desc: '站在武康大楼圆弧转角处，侧身靠墙，一手插兜，望向街道远处，利用大楼的弧形外墙作为背景。',
            composition: { direction: '竖构图', ratio: '人物占画面1/3，大楼弧形外墙为背景', angle: '平拍' }
          },
          {
            id: 'wkl-p2',
            name: '梧桐落叶',
            zone: '梧桐树道',
            people: '单人',
            desc: '走在梧桐树道上，仰头望向树冠，双臂微微展开，感受落叶飘落。秋季落叶季效果最佳，可请同伴抛撒落叶增加动感。',
            composition: { direction: '竖构图', ratio: '人物居中，梧桐树冠在上方', angle: '仰拍，展现树冠高度' }
          },
          {
            id: 'wkl-p3',
            name: '咖啡馆窗边',
            zone: '街边咖啡馆',
            people: '单人',
            desc: '坐在街边咖啡馆窗边，侧身望向窗外街道，双手捧着咖啡杯，表情自然放松，利用窗框作为画面边框。',
            composition: { direction: '竖构图', ratio: '人物占画面1/2，窗外街道虚化为背景', angle: '平拍' }
          }
        ]
      }
    ]
  },
  {
    id: 'chengdu',
    name: '成都',
    spots: [
      {
        id: 'kuanzhai',
        name: '宽窄巷子',
        city: '成都',
        tags: ['国风', '古街', '市井'],
        theme: { from: '#696969', to: '#F5DEB3' },
        zones: ['宽巷子', '窄巷子', '井巷子'],
        outfits: [
          {
            id: 'kz-o1',
            name: '宽窄巷子·国风街拍',
            season: ['春', '秋'],
            style: '国风',
            items: { top: '改良汉服上衣或新中式衬衫，藏蓝或砖红色', bottom: '马面裙或阔腿裤', shoes: '绣花鞋或布鞋', acc: '发簪+流苏耳环' },
            reason: '宽窄巷子青砖灰瓦的色调与国风服饰完美搭配，砖红色与青砖形成撞色，藏蓝色则更显沉稳古典。'
          },
          {
            id: 'kz-o2',
            name: '宽窄巷子·市井休闲',
            season: ['春', '夏', '秋'],
            style: '清新',
            items: { top: '宽松棉麻衬衫，米白或浅蓝', bottom: '直筒裤或半身裙', shoes: '帆布鞋或凉鞋', acc: '草帽+布袋包' },
            reason: '宽窄巷子有浓厚的市井生活气息，棉麻休闲风与这种氛围相符，轻松自在的穿搭更能融入街道场景。'
          },
          {
            id: 'kz-o3',
            name: '宽窄巷子·复古民国',
            season: ['秋', '冬'],
            style: '复古',
            items: { top: '旗袍或改良民国风上衣', bottom: '旗袍一体或高腰裙', shoes: '玛丽珍鞋', acc: '盘发+珍珠耳环' },
            reason: '宽窄巷子保留了清代建筑风格，民国复古风与这种历史氛围相得益彰，秋冬季节更显沉稳。'
          }
        ],
        poses: [
          {
            id: 'kz-p1',
            name: '巷子深处回眸',
            zone: '宽巷子',
            people: '单人',
            desc: '站在石板路中央，侧身45度，头部轻转向镜头方向，眼神略带回望感。双手自然垂落或轻提裙摆。利用巷子纵深感形成透视线条。',
            composition: { direction: '竖构图', ratio: '人物占画面1/3，背景巷子延伸至远处', angle: '仰拍5-10度拉伸身形' }
          },
          {
            id: 'kz-p2',
            name: '倚墙听风',
            zone: '宽窄巷子',
            people: '单人',
            desc: '背靠青砖墙，一脚微微抬起踩墙，双手插兜或抱胸，视线望向斜上方，表情放松自然。',
            composition: { direction: '竖构图', ratio: '人物居中，砖墙纹理作为背景填满画面', angle: '平拍' }
          },
          {
            id: 'kz-p3',
            name: '茶馆门前',
            zone: '窄巷子',
            people: '双人',
            desc: '两人并肩站在茶馆木门前，一人推门一人回头，形成动态感。可手持茶杯作为道具增加生活感。',
            composition: { direction: '竖构图', ratio: '人物占画面下半部分，门匾和灯笼纳入上方构图', angle: '平拍' }
          }
        ]
      },
      {
        id: 'jinli',
        name: '锦里古街',
        city: '成都',
        tags: ['古街', '夜景', '市井'],
        theme: { from: '#8B0000', to: '#FFD700' },
        zones: ['锦里主街', '三国文化区', '夜市区'],
        outfits: [
          {
            id: 'jl-o1',
            name: '锦里·三国国风',
            season: ['春', '秋'],
            style: '国风',
            items: { top: '汉代风格上衣，深红或金色', bottom: '曳地长裙或阔腿裤', shoes: '绣花鞋', acc: '发冠或发带+流苏配饰' },
            reason: '锦里以三国文化为主题，汉代风格的国风穿搭与街道氛围高度契合，深红金色系在夜间灯光下尤为华丽。'
          },
          {
            id: 'jl-o2',
            name: '锦里·夜市街拍',
            season: ['夏', '秋'],
            style: '清新',
            items: { top: '宽松印花T恤或棉麻衬衫', bottom: '牛仔短裤或半身裙', shoes: '小白鞋或凉鞋', acc: '帆布包+太阳镜' },
            reason: '锦里夜市热闹非凡，轻松休闲的穿搭更适合边逛边拍，浅色系在夜间灯光下显色效果好。'
          },
          {
            id: 'jl-o3',
            name: '锦里·复古川味',
            season: ['秋', '冬'],
            style: '复古',
            items: { top: '改良旗袍或盘扣上衣，暗红或墨绿', bottom: '阔腿裤或半身裙', shoes: '玛丽珍鞋', acc: '珍珠耳环+小巧包' },
            reason: '锦里古街的红灯笼和木质建筑营造出浓厚的复古氛围，暗红色系与红灯笼相呼应，极具川蜀韵味。'
          }
        ],
        poses: [
          {
            id: 'jl-p1',
            name: '红灯笼街道',
            zone: '锦里主街',
            people: '单人',
            desc: '走在挂满红灯笼的街道中央，仰头望向灯笼，双臂微微展开，裙摆随步伐飘动。夜间拍摄灯光效果最佳。',
            composition: { direction: '竖构图', ratio: '人物居中，红灯笼在两侧和上方形成框架', angle: '仰拍，展现灯笼密度' }
          },
          {
            id: 'jl-p2',
            name: '三国雕像旁',
            zone: '三国文化区',
            people: '单人',
            desc: '站在三国人物雕像旁，侧身面向雕像，单手轻抬做拱手礼状，视线望向雕像，表情庄重。',
            composition: { direction: '竖构图', ratio: '人物与雕像各占画面一半', angle: '平拍，雕像完整入镜' }
          },
          {
            id: 'jl-p3',
            name: '夜市小吃',
            zone: '夜市区',
            people: '单人',
            desc: '手持成都特色小吃（串串、冰粉等），侧身对着镜头，嘴角微扬，背景是热闹的夜市摊位和灯光。',
            composition: { direction: '竖构图', ratio: '人物占画面2/3，夜市背景虚化', angle: '平拍' }
          }
        ]
      },
      {
        id: 'panda',
        name: '大熊猫基地',
        city: '成都',
        tags: ['自然', '萌系', '清新'],
        theme: { from: '#2E7D32', to: '#F1F8E9' },
        zones: ['月亮产房', '熊猫别墅', '竹林步道'],
        outfits: [
          {
            id: 'pd-o1',
            name: '熊猫基地·黑白撞色',
            season: ['春', '夏', '秋'],
            style: '清新',
            items: { top: '黑白条纹衫或黑白拼色上衣', bottom: '白色阔腿裤或黑色半身裙', shoes: '小白鞋', acc: '熊猫耳朵发箍（必备道具）' },
            reason: '与熊猫的黑白配色呼应，是熊猫基地最出片的穿搭，戴上熊猫耳朵发箍与熊猫同框超级可爱。'
          },
          {
            id: 'pd-o2',
            name: '熊猫基地·竹林清新',
            season: ['春', '夏'],
            style: '清新',
            items: { top: '浅绿色或白色棉质T恤', bottom: '绿色或米白色阔腿裤', shoes: '帆布鞋或运动鞋', acc: '草帽+帆布包' },
            reason: '竹林步道绿意盎然，浅绿色系与竹林背景融为一体，清新自然，适合拍摄竹林漫步的文艺照片。'
          },
          {
            id: 'pd-o3',
            name: '熊猫基地·萌系可爱',
            season: ['春', '夏', '秋'],
            style: '清新',
            items: { top: '熊猫图案卫衣或可爱印花T恤', bottom: '休闲裤或短裙', shoes: '运动鞋', acc: '熊猫耳朵发箍+熊猫主题包包' },
            reason: '萌系可爱风与熊猫基地的氛围完全契合，熊猫周边配饰是必备道具，与熊猫同框时互动感十足。'
          }
        ],
        poses: [
          {
            id: 'pd-p1',
            name: '竹林漫步',
            zone: '竹林步道',
            people: '单人',
            desc: '走在竹林步道上，仰头望向竹梢，双臂微微展开，感受竹林的清凉。清晨光线透过竹叶形成光斑效果最佳。',
            composition: { direction: '竖构图', ratio: '人物居中，竹林在两侧形成绿色隧道', angle: '仰拍，展现竹子高度' }
          },
          {
            id: 'pd-p2',
            name: '与熊猫同框',
            zone: '熊猫别墅',
            people: '单人',
            desc: '站在熊猫围栏外，侧身面向熊猫方向，指向熊猫或做出惊喜表情，等待熊猫自然活动时抓拍。',
            composition: { direction: '竖构图', ratio: '人物占画面1/2，熊猫在背景中清晰可见', angle: '平拍' }
          },
          {
            id: 'pd-p3',
            name: '月亮产房窗前',
            zone: '月亮产房',
            people: '单人',
            desc: '站在月亮产房玻璃窗前，侧身靠窗，一手轻触玻璃，望向窗内的熊猫宝宝，表情温柔惊喜。',
            composition: { direction: '竖构图', ratio: '人物占画面1/2，窗内熊猫宝宝在背景中', angle: '平拍' }
          }
        ]
      }
    ]
  },
  {
    id: 'hangzhou',
    name: '杭州',
    spots: [
      {
        id: 'xihu',
        name: '西湖',
        city: '杭州',
        tags: ['湖景', '古典', '江南'],
        theme: { from: '#4A90D9', to: '#B8D4A8' },
        zones: ['断桥', '苏堤', '雷峰塔'],
        outfits: [
          {
            id: 'xh-o1',
            name: '西湖春日·新中式',
            season: ['春'],
            style: '国风',
            items: { top: '浅粉色交领上衣或改良汉服', bottom: '马面裙（白色或浅绿）', shoes: '绣花鞋或白色布鞋', acc: '发簪+流苏耳环' },
            reason: '西湖春季樱花盛开，浅粉与浅绿的新中式穿搭与湖光山色融为一体，断桥边拍摄效果绝佳。'
          },
          {
            id: 'xh-o2',
            name: '西湖秋意·清雅',
            season: ['秋'],
            style: '清新',
            items: { top: '米白色针织开衫', bottom: '焦糖色半身裙', shoes: '棕色乐福鞋', acc: '草编包+细项链' },
            reason: '秋季桂花飘香，米白与焦糖色系与西湖秋色相呼应，苏堤漫步出片自然。'
          },
          {
            id: 'xh-o3',
            name: '西湖夏日·度假',
            season: ['夏'],
            style: '清新',
            items: { top: '白色棉麻衬衫', bottom: '浅蓝色阔腿裤', shoes: '草编凉鞋', acc: '草帽+藤编包' },
            reason: '夏日荷花盛开，清爽的棉麻材质与荷叶绿、荷花粉形成自然色彩呼应。'
          }
        ],
        poses: [
          {
            id: 'xh-p1',
            name: '断桥烟雨',
            zone: '断桥',
            people: '单人',
            desc: '侧身倚靠白色石栏，一手轻搭栏杆，视线望向湖面远处，不看镜头。微风吹起发丝和裙摆效果最佳。',
            composition: { direction: '竖构图', ratio: '人物占左侧1/3，右侧留湖面和远山', angle: '平拍或略微仰拍' }
          },
          {
            id: 'xh-p2',
            name: '苏堤漫步',
            zone: '苏堤',
            people: '单人',
            desc: '沿苏堤行走，回头自然一笑，裙摆随步伐飘动。双人可并肩漫步，其中一人回头。',
            composition: { direction: '竖构图', ratio: '人物在中央小路上，两侧垂柳形成框架', angle: '平拍' }
          },
          {
            id: 'xh-p3',
            name: '雷峰塔下仰望',
            zone: '雷峰塔',
            people: '单人',
            desc: '站在塔前广场，微微仰头望向塔顶，双手自然垂落或轻握包带，身体略微侧转。',
            composition: { direction: '竖构图', ratio: '人物在画面下方1/4处，塔身完整纳入画面', angle: '大仰拍' }
          }
        ]
      },
      {
        id: 'lingyin',
        name: '灵隐寺',
        city: '杭州',
        tags: ['禅意', '古典', '森林'],
        theme: { from: '#33691E', to: '#FFF8E1' },
        zones: ['飞来峰', '灵隐寺大殿', '冷泉溪'],
        outfits: [
          {
            id: 'ly-o1',
            name: '灵隐·禅意素雅',
            season: ['春', '秋'],
            style: '国风',
            items: { top: '素色汉服或改良禅意上衣，白色或浅灰', bottom: '深色阔腿裤或飘逸长裙', shoes: '布鞋或绣花鞋', acc: '简约发簪，无过多装饰' },
            reason: '灵隐寺的禅意氛围需要素雅的穿搭来呼应，白色和浅灰色在古寺背景下显得庄重而不失美感。'
          },
          {
            id: 'ly-o2',
            name: '灵隐·森林清新',
            season: ['春', '夏'],
            style: '清新',
            items: { top: '浅绿色或白色棉质衬衫', bottom: '阔腿裤或半身裙', shoes: '帆布鞋', acc: '草帽+布袋包' },
            reason: '灵隐寺周围古木参天，清新的绿色系穿搭与森林环境融为一体，在古木下拍摄效果极佳。'
          },
          {
            id: 'ly-o3',
            name: '灵隐·秋日金黄',
            season: ['秋'],
            style: '复古',
            items: { top: '米黄色或焦糖色针织衫', bottom: '棕色半身裙', shoes: '乐福鞋', acc: '贝雷帽+皮质小包' },
            reason: '秋天灵隐寺银杏变黄，暖色系穿搭与金黄色银杏叶形成温暖的秋日画面。'
          }
        ],
        poses: [
          {
            id: 'ly-p1',
            name: '飞来峰石刻前',
            zone: '飞来峰',
            people: '单人',
            desc: '站在飞来峰石刻佛像前，侧身合掌，微微低头，表情虔诚，利用石刻作为背景。',
            composition: { direction: '竖构图', ratio: '人物占画面1/3，石刻佛像为背景', angle: '平拍' }
          },
          {
            id: 'ly-p2',
            name: '古木参天',
            zone: '灵隐寺大殿',
            people: '单人',
            desc: '站在千年古木旁，一手轻触树干，仰头望向树冠，感受古木的沧桑感。',
            composition: { direction: '竖构图', ratio: '人物占画面下方1/3，古木向上延伸', angle: '仰拍，展现古木高度' }
          },
          {
            id: 'ly-p3',
            name: '冷泉溪边',
            zone: '冷泉溪',
            people: '单人',
            desc: '坐在冷泉溪边的石头上，一手轻触溪水，侧身望向溪流，表情宁静，背景是溪边的古木和苔藓。',
            composition: { direction: '竖构图', ratio: '人物占画面1/2，溪流和古木为背景', angle: '平拍' }
          }
        ]
      },
      {
        id: 'wuzhen',
        name: '乌镇',
        city: '杭州',
        tags: ['江南水乡', '古镇', '文艺'],
        theme: { from: '#37474F', to: '#E0F2F1' },
        zones: ['西栅景区', '东栅老街', '水上戏台'],
        outfits: [
          {
            id: 'wz-o1',
            name: '乌镇·江南水乡',
            season: ['春', '夏'],
            style: '国风',
            items: { top: '白色或浅蓝色汉服上衣', bottom: '飘逸长裙，白色或水墨蓝', shoes: '绣花鞋', acc: '油纸伞+发簪' },
            reason: '乌镇黑白灰的水乡色调与白色、浅蓝汉服形成清雅的对比，油纸伞在水边的倒影是乌镇最经典的打卡画面。'
          },
          {
            id: 'wz-o2',
            name: '乌镇·文艺复古',
            season: ['秋'],
            style: '复古',
            items: { top: '复古格纹衬衫或针织开衫', bottom: '高腰半身裙，深色系', shoes: '玛丽珍鞋', acc: '贝雷帽+皮质小包' },
            reason: '秋天乌镇古朴宁静，复古文艺风与古镇氛围相得益彰，深色系在黑白建筑背景下更显质感。'
          },
          {
            id: 'wz-o3',
            name: '乌镇·清晨素雅',
            season: ['春', '秋'],
            style: '清新',
            items: { top: '白色棉麻衬衫', bottom: '浅灰色阔腿裤', shoes: '帆布鞋', acc: '草帽+帆布包' },
            reason: '清晨乌镇薄雾弥漫，素雅的白灰色系与水乡晨雾融为一体，营造出诗意的江南意境。'
          }
        ],
        poses: [
          {
            id: 'wz-p1',
            name: '乌篷船上',
            zone: '西栅景区',
            people: '单人',
            desc: '坐在乌篷船船头，侧身望向水面，一手轻触船沿，裙摆自然散开，背景是两岸白墙黑瓦的民居。',
            composition: { direction: '竖构图', ratio: '人物占画面1/2，水面和民居为背景', angle: '平拍' }
          },
          {
            id: 'wz-p2',
            name: '石桥倒影',
            zone: '东栅老街',
            people: '单人',
            desc: '站在石桥上，侧身靠栏，低头看向水面倒影，利用石桥和水面倒影形成对称构图。',
            composition: { direction: '竖构图', ratio: '人物与倒影各占一半', angle: '平拍，与水面齐平' }
          },
          {
            id: 'wz-p3',
            name: '水上戏台',
            zone: '水上戏台',
            people: '单人',
            desc: '站在水上戏台前的石阶上，背对戏台，面朝镜头，双手自然垂落，背景是精美的戏台建筑。',
            composition: { direction: '竖构图', ratio: '人物占画面下方1/3，戏台建筑为主体', angle: '平拍' }
          }
        ]
      }
    ]
  },
  {
    id: 'xian',
    name: '西安',
    spots: [
      {
        id: 'datang',
        name: '大唐不夜城',
        city: '西安',
        tags: ['盛唐', '夜景', '国风'],
        theme: { from: '#8B1A1A', to: '#D4A017' },
        zones: ['步行街中轴', '不倒翁广场', '玄奘雕像'],
        outfits: [
          {
            id: 'dt-o1',
            name: '盛唐华服·齐胸襦裙',
            season: ['春', '夏', '秋'],
            style: '国风',
            items: { top: '齐胸襦裙上衣（红色或金色）', bottom: '曳地长裙', shoes: '绣花翘头履', acc: '步摇+抹额' },
            reason: '大唐不夜城以盛唐文化为主题，齐胸襦裙是最契合场景的穿搭，夜间灯光下金红色系尤为华丽。'
          },
          {
            id: 'dt-o2',
            name: '国潮街头·唐风改良',
            season: ['秋', '冬'],
            style: '国风',
            items: { top: '唐风印花卫衣或外套', bottom: '黑色直筒裤', shoes: '老爹鞋', acc: '唐风配饰包' },
            reason: '改良国潮风兼顾舒适与文化感，适合不想穿传统汉服但想融入氛围的用户。'
          },
          {
            id: 'dt-o3',
            name: '夜游不夜城·复古',
            season: ['秋', '冬'],
            style: '复古',
            items: { top: '深红色或墨绿色针织毛衣', bottom: '皮质半身裙', shoes: '短靴', acc: '复古耳环+小方包' },
            reason: '夜间灯光以暖金色为主，深色系穿搭与灯光形成对比，人物更突出，适合夜拍。'
          }
        ],
        poses: [
          {
            id: 'dt-p1',
            name: '不倒翁广场留影',
            zone: '不倒翁广场',
            people: '单人',
            desc: '模仿不倒翁造型：双手展开，身体微微倾斜，头部保持正直，面带微笑。夜间灯光下拍摄，背景为广场灯光。',
            composition: { direction: '竖构图', ratio: '全身照，人物居中，背景灯光虚化', angle: '平拍' }
          },
          {
            id: 'dt-p2',
            name: '步行街灯光穿行',
            zone: '步行街中轴',
            people: '单人',
            desc: '沿步行街中轴行走，不看镜头，利用两侧建筑灯光形成光影效果。步伐自然，裙摆随步伐飘动。',
            composition: { direction: '竖构图', ratio: '人物在中轴线上，两侧建筑灯光对称', angle: '仰拍增加气势' }
          },
          {
            id: 'dt-p3',
            name: '玄奘雕像前',
            zone: '玄奘雕像',
            people: '单人',
            desc: '站在雕像侧方，侧身面向雕像，单手轻抬做拱手礼状，视线望向雕像，表情虔诚。',
            composition: { direction: '竖构图', ratio: '人物与雕像各占画面一半', angle: '平拍，雕像完整入镜' }
          }
        ]
      },
      {
        id: 'chengqiang',
        name: '西安城墙',
        city: '西安',
        tags: ['古典', '历史', '国风'],
        theme: { from: '#795548', to: '#FFF3E0' },
        zones: ['南门城楼', '城墙顶道', '护城河'],
        outfits: [
          {
            id: 'cq-o1',
            name: '城墙·盛唐国风',
            season: ['春', '秋'],
            style: '国风',
            items: { top: '唐制圆领袍或改良汉服，砖红或土黄色', bottom: '阔腿裤或马面裙', shoes: '绣花鞋或布鞋', acc: '发冠或发带' },
            reason: '西安城墙的砖红色调与唐制圆领袍的土黄、砖红色系完美呼应，在城墙上拍摄有穿越千年的历史感。'
          },
          {
            id: 'cq-o2',
            name: '城墙·骑行清新',
            season: ['春', '夏', '秋'],
            style: '清新',
            items: { top: '宽松棉质T恤或衬衫', bottom: '牛仔裤或运动裤', shoes: '运动鞋', acc: '棒球帽+帆布包' },
            reason: '城墙顶道可以骑行，休闲运动风最适合骑行打卡，轻便的穿搭方便活动，也更贴近生活感。'
          },
          {
            id: 'cq-o3',
            name: '城墙·夕阳复古',
            season: ['秋', '冬'],
            style: '复古',
            items: { top: '驼色或棕色大衣', bottom: '高腰半身裙', shoes: '踝靴', acc: '格纹围巾+皮质包' },
            reason: '夕阳西下时城墙被染成金红色，驼色大衣与夕阳色调相呼应，是城墙最美的拍摄时机。'
          }
        ],
        poses: [
          {
            id: 'cq-p1',
            name: '城楼远眺',
            zone: '南门城楼',
            people: '单人',
            desc: '站在城楼垛口处，一手扶垛口，望向城外远处，表情坚毅，利用城楼的宏伟建筑作为背景。',
            composition: { direction: '竖构图', ratio: '人物占画面1/3，城楼建筑为背景', angle: '平拍或略微仰拍' }
          },
          {
            id: 'cq-p2',
            name: '城墙骑行',
            zone: '城墙顶道',
            people: '单人',
            desc: '骑着租来的自行车在城墙顶道上，侧身回头微笑，背景是城墙延伸至远处的景色。',
            composition: { direction: '横构图', ratio: '人物占画面1/3，城墙顶道延伸至远处', angle: '平拍' }
          },
          {
            id: 'cq-p3',
            name: '护城河倒影',
            zone: '护城河',
            people: '单人',
            desc: '站在护城河边，侧身望向城墙倒影，利用水面倒影与城墙实景形成对称构图。',
            composition: { direction: '竖构图', ratio: '城墙与倒影各占一半，人物在侧边', angle: '平拍，与水面齐平' }
          }
        ]
      },
      {
        id: 'huaqing',
        name: '华清宫',
        city: '西安',
        tags: ['温泉', '历史', '国风'],
        theme: { from: '#880E4F', to: '#FCE4EC' },
        zones: ['骊山', '长生殿', '芙蓉园'],
        outfits: [
          {
            id: 'hq-o1',
            name: '华清宫·杨贵妃风',
            season: ['春', '夏'],
            style: '国风',
            items: { top: '齐胸汉服或唐制上衣，粉色或浅紫色', bottom: '曳地长裙，飘逸材质', shoes: '绣花鞋', acc: '步摇+珍珠耳环' },
            reason: '华清宫是杨贵妃的故地，粉色和浅紫色的唐制汉服与这里的历史氛围完美契合，在长生殿前拍摄有穿越感。'
          },
          {
            id: 'hq-o2',
            name: '华清宫·温泉雅致',
            season: ['秋', '冬'],
            style: '国风',
            items: { top: '改良旗袍或新中式上衣，暗红或玫瑰色', bottom: '阔腿裤或半身裙', shoes: '玛丽珍鞋', acc: '珍珠发饰+小巧包' },
            reason: '秋冬华清宫温泉氤氲，暗红玫瑰色系与温泉的暖意相呼应，在骊山背景下显得格外雅致。'
          },
          {
            id: 'hq-o3',
            name: '华清宫·清新游园',
            season: ['春', '夏'],
            style: '清新',
            items: { top: '白色或浅粉色棉质衬衫', bottom: '碎花半身裙', shoes: '小白鞋', acc: '草帽+帆布包' },
            reason: '春夏华清宫花团锦簇，清新的碎花穿搭与园林花卉相呼应，轻松自在适合全天游览。'
          }
        ],
        poses: [
          {
            id: 'hq-p1',
            name: '长生殿前',
            zone: '长生殿',
            people: '单人',
            desc: '站在长生殿前，侧身面向殿门，一手轻扶门柱，望向殿内，表情若有所思，营造穿越历史的意境。',
            composition: { direction: '竖构图', ratio: '人物占画面1/3，长生殿建筑为背景', angle: '平拍' }
          },
          {
            id: 'hq-p2',
            name: '骊山远眺',
            zone: '骊山',
            people: '单人',
            desc: '站在骊山山腰，背对镜头，面朝山下华清宫全景，双臂微微展开，感受山风。',
            composition: { direction: '横构图', ratio: '人物占画面下方1/4，华清宫全景为主体', angle: '平拍' }
          },
          {
            id: 'hq-p3',
            name: '芙蓉池边',
            zone: '芙蓉园',
            people: '单人',
            desc: '站在芙蓉池边，侧身低头看向水面，一手轻触水面，裙摆自然散开，背景是池中倒影的建筑。',
            composition: { direction: '竖构图', ratio: '人物与倒影各占一半', angle: '平拍，与水面齐平' }
          }
        ]
      }
    ]
  },
  {
    id: 'sanya',
    name: '三亚',
    spots: [
      {
        id: 'yalong',
        name: '亚龙湾',
        city: '三亚',
        tags: ['海滩', '度假', '热带'],
        theme: { from: '#0288D1', to: '#E0F7FA' },
        zones: ['沙滩区', '海边礁石', '椰林步道'],
        outfits: [
          {
            id: 'yl-o1',
            name: '亚龙湾·热带度假',
            season: ['夏'],
            style: '清新',
            items: { top: '印花比基尼或吊带上衣', bottom: '沙滩裤或碎花半身裙', shoes: '人字拖或赤脚', acc: '草帽+太阳镜+防晒喷雾' },
            reason: '亚龙湾是中国最美海湾之一，热带印花和鲜艳色彩在蓝天白云背景下极为出片，是海边度假的标配穿搭。'
          },
          {
            id: 'yl-o2',
            name: '亚龙湾·清新海风',
            season: ['春', '夏', '秋'],
            style: '清新',
            items: { top: '白色棉麻衬衫或宽松T恤', bottom: '浅蓝色阔腿裤或白色半身裙', shoes: '帆布鞋或凉鞋', acc: '草帽+帆布包' },
            reason: '白色和浅蓝色系与海水颜色相呼应，清新自然，在椰林步道和沙滩上都非常出片。'
          },
          {
            id: 'yl-o3',
            name: '亚龙湾·夕阳浪漫',
            season: ['秋', '冬'],
            style: '复古',
            items: { top: '橙色或珊瑚色吊带裙', bottom: '裙子一体', shoes: '凉鞋或赤脚', acc: '贝壳项链+太阳镜' },
            reason: '三亚夕阳以橙红色著称，橙色和珊瑚色系与夕阳色调完美融合，是海边夕阳拍摄的最佳穿搭。'
          }
        ],
        poses: [
          {
            id: 'yl-p1',
            name: '海边奔跑',
            zone: '沙滩区',
            people: '单人',
            desc: '在沙滩上奔跑，回头微笑，裙摆和头发随风飘动，背景是蓝天白云和碧蓝海水。抓拍动态瞬间效果最佳。',
            composition: { direction: '横构图', ratio: '人物占画面1/3，海天背景为主体', angle: '平拍' }
          },
          {
            id: 'yl-p2',
            name: '礁石眺望',
            zone: '海边礁石',
            people: '单人',
            desc: '站在礁石上，侧身望向大海，双臂微微展开，感受海风，背景是无边的蓝色海洋。',
            composition: { direction: '竖构图', ratio: '人物占画面1/3，大海和天空为背景', angle: '平拍或略微仰拍' }
          },
          {
            id: 'yl-p3',
            name: '椰林漫步',
            zone: '椰林步道',
            people: '单人',
            desc: '走在椰林步道上，仰头望向椰树树冠，双臂微微展开，感受热带风情。',
            composition: { direction: '竖构图', ratio: '人物居中，椰树在两侧形成热带框架', angle: '仰拍，展现椰树高度' }
          }
        ]
      },
      {
        id: 'tianyahaijiao',
        name: '天涯海角',
        city: '三亚',
        tags: ['海景', '浪漫', '地标'],
        theme: { from: '#1565C0', to: '#E3F2FD' },
        zones: ['天涯石', '海角石', '海滩步道'],
        outfits: [
          {
            id: 'ty-o1',
            name: '天涯海角·浪漫白裙',
            season: ['春', '夏', '秋'],
            style: '清新',
            items: { top: '白色飘逸连衣裙或吊带裙', bottom: '裙子一体', shoes: '凉鞋或赤脚', acc: '草帽+太阳镜' },
            reason: '天涯海角是浪漫的代名词，白色飘逸长裙在海风中飘动，与蓝天碧海形成最经典的浪漫画面。'
          },
          {
            id: 'ty-o2',
            name: '天涯海角·热带鲜艳',
            season: ['夏'],
            style: '清新',
            items: { top: '鲜艳印花上衣，红色或黄色', bottom: '白色阔腿裤或短裙', shoes: '人字拖', acc: '太阳镜+贝壳项链' },
            reason: '鲜艳的热带印花在蓝色海洋背景下极为突出，色彩对比强烈，出片效果惊艳。'
          },
          {
            id: 'ty-o3',
            name: '天涯海角·夕阳金色',
            season: ['秋', '冬'],
            style: '复古',
            items: { top: '金色或橙色吊带裙', bottom: '裙子一体', shoes: '凉鞋', acc: '金色耳环+太阳镜' },
            reason: '天涯海角的夕阳极为壮观，金色和橙色系与夕阳余晖融为一体，是天涯海角最美的拍摄时机。'
          }
        ],
        poses: [
          {
            id: 'ty-p1',
            name: '天涯石题字',
            zone: '天涯石',
            people: '双人',
            desc: '两人站在天涯石前，面朝镜头，一人指向石上题字，另一人望向大海，背景是刻有"天涯"字样的巨石。',
            composition: { direction: '竖构图', ratio: '人物占画面下方1/2，天涯石为背景', angle: '平拍' }
          },
          {
            id: 'ty-p2',
            name: '海浪追逐',
            zone: '海滩步道',
            people: '单人',
            desc: '站在海浪边缘，海浪涌来时向后跑，裙摆和头发随风飘动，抓拍与海浪互动的动态瞬间。',
            composition: { direction: '横构图', ratio: '人物占画面1/3，海浪和天空为背景', angle: '平拍' }
          },
          {
            id: 'ty-p3',
            name: '海角远眺',
            zone: '海角石',
            people: '单人',
            desc: '站在海角石旁，背对镜头，面朝大海，双臂展开，感受站在天涯海角的壮阔感。',
            composition: { direction: '横构图', ratio: '人物占画面下方1/4，无边大海为主体', angle: '平拍' }
          }
        ]
      },
      {
        id: 'nanshan',
        name: '南山文化旅游区',
        city: '三亚',
        tags: ['佛教', '海景', '文化'],
        theme: { from: '#F57F17', to: '#FFF9C4' },
        zones: ['南海观音', '佛教文化园', '海上观音台'],
        outfits: [
          {
            id: 'ns-o1',
            name: '南山·禅意素雅',
            season: ['春', '秋'],
            style: '国风',
            items: { top: '素色汉服或改良禅意上衣，白色或浅灰', bottom: '飘逸长裙', shoes: '布鞋', acc: '简约发簪，无过多装饰' },
            reason: '南山是佛教圣地，素雅的白色穿搭表达对佛教文化的尊重，在南海观音前拍摄庄重而美观。'
          },
          {
            id: 'ns-o2',
            name: '南山·海边清新',
            season: ['夏'],
            style: '清新',
            items: { top: '白色棉麻衬衫', bottom: '浅蓝色阔腿裤', shoes: '凉鞋', acc: '草帽+帆布包' },
            reason: '南山临海，清新的白蓝色系与海景相呼应，在海上观音台拍摄时背景是无边大海，极为壮观。'
          },
          {
            id: 'ns-o3',
            name: '南山·金色庄严',
            season: ['秋', '冬'],
            style: '国风',
            items: { top: '金色或暗黄色改良汉服上衣', bottom: '深色阔腿裤或半身裙', shoes: '绣花鞋', acc: '简约发饰' },
            reason: '南山佛教建筑多为金色装饰，金色系穿搭与建筑色调相呼应，在佛教文化园拍摄庄严而华丽。'
          }
        ],
        poses: [
          {
            id: 'ns-p1',
            name: '南海观音前',
            zone: '南海观音',
            people: '单人',
            desc: '站在南海观音像前，侧身合掌，微微低头，表情虔诚，背景是高大的观音像和蓝天大海。',
            composition: { direction: '竖构图', ratio: '人物占画面下方1/4，观音像为主体', angle: '仰拍，展现观音像高度' }
          },
          {
            id: 'ns-p2',
            name: '海上观音台',
            zone: '海上观音台',
            people: '单人',
            desc: '站在海上观音台边缘，背对镜头，面朝大海，双臂展开，背景是无边的南海。',
            composition: { direction: '横构图', ratio: '人物占画面下方1/4，大海和天空为主体', angle: '平拍' }
          },
          {
            id: 'ns-p3',
            name: '佛教文化园',
            zone: '佛教文化园',
            people: '单人',
            desc: '走在佛教文化园的石板路上，侧身行走，一手轻触路边的石灯笼，望向远处的建筑，表情宁静。',
            composition: { direction: '竖构图', ratio: '人物占画面1/3，石灯笼和建筑为背景', angle: '平拍' }
          }
        ]
      }
    ]
  },
  {
    id: 'chongqing',
    name: '重庆',
    spots: [
      {
        id: 'hongyadong',
        name: '洪崖洞',
        city: '重庆',
        tags: ['夜景', '山城', '赛博朋克'],
        theme: { from: '#1A1A2E', to: '#E94560' },
        zones: ['对岸观景点', '内部栈道', '底层商业街'],
        outfits: [
          {
            id: 'hy-o1',
            name: '山城夜色·赛博朋克',
            season: ['秋', '冬'],
            style: '复古',
            items: { top: '黑色皮质夹克或机车服', bottom: '黑色紧身裤', shoes: '马丁靴', acc: '金属链条包+夸张耳环' },
            reason: '洪崖洞夜景霓虹感十足，黑色皮质穿搭与赛博朋克氛围完美契合，夜拍人物轮廓清晰。'
          },
          {
            id: 'hy-o2',
            name: '吊脚楼下·国风',
            season: ['春', '秋'],
            style: '国风',
            items: { top: '改良旗袍或盘扣上衣', bottom: '阔腿裤或马面裙', shoes: '绣花鞋', acc: '旗袍包+珍珠发饰' },
            reason: '洪崖洞吊脚楼建筑有浓厚的巴渝传统文化气息，国风穿搭与建筑风格相呼应。'
          },
          {
            id: 'hy-o3',
            name: '夜游山城·街头',
            season: ['夏', '秋'],
            style: '清新',
            items: { top: '白色或浅色T恤', bottom: '牛仔短裤或短裙', shoes: '小白鞋', acc: '帆布包+棒球帽' },
            reason: '简洁的浅色穿搭在夜间彩色灯光映照下会呈现出丰富的色彩变化，出片效果意外惊艳。'
          }
        ],
        poses: [
          {
            id: 'hy-p1',
            name: '千与千寻取景角',
            zone: '对岸观景点',
            people: '单人',
            desc: '站在对岸桥头，以洪崖洞全景为背景，双手自然垂落或轻握栏杆，面向镜头微笑。夜间拍摄，背景灯光全亮时效果最佳。',
            composition: { direction: '竖构图', ratio: '人物占下方1/3，洪崖洞全景灯光作为背景', angle: '平拍' }
          },
          {
            id: 'hy-p2',
            name: '吊脚楼栈道',
            zone: '内部栈道',
            people: '单人',
            desc: '站在栈道上，一手扶木质栏杆，侧身望向远处江景，裙摆或外套随风飘动。',
            composition: { direction: '竖构图', ratio: '木质栏杆作为前景，人物在中景，江景在远景，形成三层次构图', angle: '平拍' }
          },
          {
            id: 'hy-p3',
            name: '霓虹灯下',
            zone: '底层商业街',
            people: '单人',
            desc: '站在霓虹灯招牌下，仰头望向灯牌，或侧脸对着灯光，让彩色灯光打在脸上形成光影效果。',
            composition: { direction: '竖构图', ratio: '半身或特写，灯牌文字纳入画面上方', angle: '仰拍' }
          }
        ]
      },
      {
        id: 'ciqikou',
        name: '磁器口古镇',
        city: '重庆',
        tags: ['古镇', '市井', '巴渝'],
        theme: { from: '#4E342E', to: '#FFF8E1' },
        zones: ['主街', '码头', '后街小巷'],
        outfits: [
          {
            id: 'cqk-o1',
            name: '磁器口·巴渝国风',
            season: ['春', '秋'],
            style: '国风',
            items: { top: '改良汉服或新中式上衣，砖红或藏蓝', bottom: '马面裙或阔腿裤', shoes: '绣花鞋', acc: '发簪+流苏耳环' },
            reason: '磁器口古镇保留了浓厚的巴渝文化，国风穿搭与古镇的青砖黛瓦相得益彰，砖红色与古镇色调完美融合。'
          },
          {
            id: 'cqk-o2',
            name: '磁器口·市井休闲',
            season: ['春', '夏', '秋'],
            style: '清新',
            items: { top: '宽松棉麻衬衫，米白或浅蓝', bottom: '直筒裤或半身裙', shoes: '帆布鞋', acc: '草帽+布袋包' },
            reason: '磁器口有浓厚的市井生活气息，棉麻休闲风与这种氛围相符，边逛边拍更加自然。'
          },
          {
            id: 'cqk-o3',
            name: '磁器口·复古民国',
            season: ['秋', '冬'],
            style: '复古',
            items: { top: '旗袍或改良民国风上衣', bottom: '旗袍一体或高腰裙', shoes: '玛丽珍鞋', acc: '盘发+珍珠耳环' },
            reason: '磁器口古镇有民国时期的历史积淀，民国复古风与古镇氛围高度契合，秋冬季节更显沉稳。'
          }
        ],
        poses: [
          {
            id: 'cqk-p1',
            name: '古镇主街漫步',
            zone: '主街',
            people: '单人',
            desc: '走在古镇主街石板路上，侧身行走，一手提着小吃袋，回头微笑，背景是两侧的古建筑和招牌。',
            composition: { direction: '竖构图', ratio: '人物占画面1/2，古街延伸至远处', angle: '平拍' }
          },
          {
            id: 'cqk-p2',
            name: '码头江景',
            zone: '码头',
            people: '单人',
            desc: '站在嘉陵江码头边，侧身望向江面，一手轻扶码头栏杆，背景是嘉陵江和对岸的山城景色。',
            composition: { direction: '竖构图', ratio: '人物占画面1/3，江景和山城为背景', angle: '平拍' }
          },
          {
            id: 'cqk-p3',
            name: '后街小巷',
            zone: '后街小巷',
            people: '单人',
            desc: '走在后街幽静的小巷中，侧身行走，一手轻触青砖墙，望向巷子深处，利用小巷的纵深感形成透视构图。',
            composition: { direction: '竖构图', ratio: '人物占画面1/3，小巷延伸至远处', angle: '平拍' }
          }
        ]
      },
      {
        id: 'wulong',
        name: '武隆天坑',
        city: '重庆',
        tags: ['自然奇观', '峡谷', '探险'],
        theme: { from: '#1B5E20', to: '#E8F5E9' },
        zones: ['天生三桥', '龙水峡地缝', '仙女山'],
        outfits: [
          {
            id: 'wl-o1',
            name: '武隆·户外探险',
            season: ['春', '夏', '秋'],
            style: '清新',
            items: { top: '速干T恤或户外衬衫，鲜艳色系', bottom: '户外裤或运动裤', shoes: '登山鞋或运动鞋', acc: '棒球帽+双肩包' },
            reason: '武隆天坑是自然奇观，户外探险风最适合这里的地形，鲜艳色系在绿色峡谷背景下极为突出。'
          },
          {
            id: 'wl-o2',
            name: '武隆·仙女山清新',
            season: ['夏'],
            style: '清新',
            items: { top: '白色棉质衬衫或宽松T恤', bottom: '浅色阔腿裤或半身裙', shoes: '帆布鞋', acc: '草帽+帆布包' },
            reason: '仙女山夏季凉爽，白色清新穿搭在绿色草原背景下非常出片，是避暑胜地的最佳穿搭。'
          },
          {
            id: 'wl-o3',
            name: '武隆·峡谷文艺',
            season: ['秋'],
            style: '复古',
            items: { top: '棕色或墨绿色针织衫', bottom: '高腰阔腿裤', shoes: '登山鞋', acc: '贝雷帽+帆布包' },
            reason: '秋天武隆峡谷层林尽染，复古棕色系与秋日色调相呼应，在天生三桥前拍摄有大片感。'
          }
        ],
        poses: [
          {
            id: 'wl-p1',
            name: '天生三桥仰拍',
            zone: '天生三桥',
            people: '单人',
            desc: '站在天生三桥下方，仰头望向桥洞，双臂展开，感受天然石桥的震撼。利用桥洞形成天然框架。',
            composition: { direction: '竖构图', ratio: '人物占画面下方1/4，桥洞为主体', angle: '大仰拍，展现桥洞高度' }
          },
          {
            id: 'wl-p2',
            name: '峡谷栈道',
            zone: '龙水峡地缝',
            people: '单人',
            desc: '走在峡谷栈道上，侧身行走，一手扶栏杆，望向峡谷深处，背景是两侧高耸的峡谷岩壁。',
            composition: { direction: '竖构图', ratio: '人物占画面1/3，峡谷岩壁在两侧延伸', angle: '平拍' }
          },
          {
            id: 'wl-p3',
            name: '仙女山草原',
            zone: '仙女山',
            people: '单人',
            desc: '站在仙女山草原上，双臂展开，仰头望向天空，背景是无边的绿色草原和蓝天白云。',
            composition: { direction: '横构图', ratio: '人物占画面下方1/3，草原和天空为主体', angle: '平拍' }
          }
        ]
      }
    ]
  },
  {
    id: 'guilin',
    name: '桂林',
    spots: [
      {
        id: 'lijiang',
        name: '漓江',
        city: '桂林',
        tags: ['山水', '竹筏', '自然'],
        theme: { from: '#2E7D32', to: '#E3F2FD' },
        zones: ['竹筏漂流段', '九马画山', '黄布倒影'],
        outfits: [
          {
            id: 'lj-o1',
            name: '漓江·山水国风',
            season: ['春', '夏'],
            style: '国风',
            items: { top: '水墨风汉服，白色或浅灰，水墨印花', bottom: '飘逸长裙', shoes: '绣花鞋', acc: '发簪+油纸伞' },
            reason: '漓江山水如画，水墨风格的汉服与山水意境完美融合，油纸伞在竹筏上的画面是漓江最经典的打卡照。'
          },
          {
            id: 'lj-o2',
            name: '漓江·清新自然',
            season: ['春', '夏', '秋'],
            style: '清新',
            items: { top: '白色棉麻衬衫或浅绿色T恤', bottom: '阔腿裤或半身裙', shoes: '帆布鞋或凉鞋', acc: '草帽+帆布包' },
            reason: '漓江两岸绿意盎然，清新的白绿色系与自然环境融为一体，在竹筏上拍摄轻松自然。'
          },
          {
            id: 'lj-o3',
            name: '漓江·秋日诗意',
            season: ['秋'],
            style: '复古',
            items: { top: '米黄色或焦糖色针织衫', bottom: '棕色半身裙', shoes: '乐福鞋', acc: '贝雷帽+皮质小包' },
            reason: '秋天漓江两岸色彩丰富，暖色系穿搭与秋日山水相呼应，营造出诗意的山水画面。'
          }
        ],
        poses: [
          {
            id: 'lj-p1',
            name: '竹筏撑篙',
            zone: '竹筏漂流段',
            people: '单人',
            desc: '站在竹筏上，一手撑篙，侧身望向远处的山峰，裙摆随风飘动，背景是漓江两岸的喀斯特山峰。',
            composition: { direction: '竖构图', ratio: '人物占画面1/3，漓江山水为背景', angle: '平拍' }
          },
          {
            id: 'lj-p2',
            name: '黄布倒影',
            zone: '黄布倒影',
            people: '单人',
            desc: '站在漓江边，侧身低头看向水面，利用水面倒影与山峰形成对称构图，人物作为点缀。',
            composition: { direction: '竖构图', ratio: '山峰与倒影各占一半，人物在侧边', angle: '平拍，与水面齐平' }
          },
          {
            id: 'lj-p3',
            name: '九马画山前',
            zone: '九马画山',
            people: '单人',
            desc: '站在九马画山对岸，背对镜头，面朝山峰，双臂展开，感受山水的壮阔。',
            composition: { direction: '横构图', ratio: '人物占画面下方1/4，九马画山为主体', angle: '平拍' }
          }
        ]
      },
      {
        id: 'yangshuo',
        name: '阳朔西街',
        city: '桂林',
        tags: ['文艺', '古街', '山水'],
        theme: { from: '#5D4037', to: '#FFF9C4' },
        zones: ['西街主街', '遇龙河', '月亮山'],
        outfits: [
          {
            id: 'ys-o1',
            name: '阳朔·文艺波西米亚',
            season: ['春', '夏'],
            style: '清新',
            items: { top: '波西米亚风印花上衣或宽松棉麻衬衫', bottom: '碎花半身裙或阔腿裤', shoes: '凉鞋或草编鞋', acc: '草帽+流苏包' },
            reason: '阳朔西街有浓厚的文艺气息，波西米亚风与这里的自由氛围完美契合，在山水背景下极为出片。'
          },
          {
            id: 'ys-o2',
            name: '阳朔·骑行清新',
            season: ['春', '秋'],
            style: '清新',
            items: { top: '宽松T恤或棉质衬衫', bottom: '牛仔裤或运动裤', shoes: '运动鞋', acc: '棒球帽+帆布包' },
            reason: '阳朔遇龙河骑行是必体验项目，休闲运动风最适合骑行打卡，轻便的穿搭方便活动。'
          },
          {
            id: 'ys-o3',
            name: '阳朔·国风山水',
            season: ['秋'],
            style: '国风',
            items: { top: '改良汉服上衣，浅绿或水墨蓝', bottom: '飘逸长裙', shoes: '绣花鞋', acc: '发簪+油纸伞' },
            reason: '秋天阳朔山水色彩丰富，国风穿搭与喀斯特山峰的自然美景相得益彰，在遇龙河边拍摄极为出片。'
          }
        ],
        poses: [
          {
            id: 'ys-p1',
            name: '遇龙河竹筏',
            zone: '遇龙河',
            people: '双人',
            desc: '两人坐在竹筏上，一人望向远处山峰，另一人看向镜头微笑，背景是遇龙河两岸的田园风光。',
            composition: { direction: '横构图', ratio: '两人占画面1/2，遇龙河山水为背景', angle: '平拍' }
          },
          {
            id: 'ys-p2',
            name: '月亮山穿洞',
            zone: '月亮山',
            people: '单人',
            desc: '站在月亮山山洞前，利用圆形山洞作为天然画框，人物站在洞口，背景是洞外的蓝天和山峰。',
            composition: { direction: '竖构图', ratio: '圆形山洞为框架，人物居中', angle: '平拍' }
          },
          {
            id: 'ys-p3',
            name: '西街夜市',
            zone: '西街主街',
            people: '单人',
            desc: '走在西街夜市上，手持特色小吃，侧身对着镜头，嘴角微扬，背景是热闹的夜市灯光和古建筑。',
            composition: { direction: '竖构图', ratio: '人物占画面2/3，夜市背景虚化', angle: '平拍' }
          }
        ]
      },
      {
        id: 'longji',
        name: '龙脊梯田',
        city: '桂林',
        tags: ['梯田', '壮族', '自然'],
        theme: { from: '#558B2F', to: '#FFF8E1' },
        zones: ['金坑梯田', '平安梯田', '壮族村寨'],
        outfits: [
          {
            id: 'lji-o1',
            name: '龙脊·壮族民族风',
            season: ['春', '秋'],
            style: '国风',
            items: { top: '壮族风格印花上衣或改良民族服饰，红色或蓝色', bottom: '阔腿裤或半身裙', shoes: '布鞋', acc: '民族风头饰+流苏耳环' },
            reason: '龙脊梯田是壮族聚居地，民族风穿搭与当地文化高度契合，红蓝色系在绿色梯田背景下极为突出。'
          },
          {
            id: 'lji-o2',
            name: '龙脊·田园清新',
            season: ['夏'],
            style: '清新',
            items: { top: '白色棉质衬衫或浅绿色T恤', bottom: '阔腿裤', shoes: '帆布鞋', acc: '草帽+帆布包' },
            reason: '夏季梯田绿意盎然，清新的白绿色系与梯田的绿色融为一体，在梯田间漫步拍摄自然清新。'
          },
          {
            id: 'lji-o3',
            name: '龙脊·秋收金黄',
            season: ['秋'],
            style: '复古',
            items: { top: '米黄色或焦糖色针织衫', bottom: '棕色半身裙', shoes: '登山鞋', acc: '草帽+帆布包' },
            reason: '秋天梯田稻谷金黄，暖色系穿搭与金黄色梯田相呼应，是龙脊梯田最美的拍摄季节。'
          }
        ],
        poses: [
          {
            id: 'lji-p1',
            name: '梯田全景',
            zone: '金坑梯田',
            people: '单人',
            desc: '站在梯田观景台，背对镜头，面朝梯田全景，双臂展开，感受梯田的壮阔。',
            composition: { direction: '横构图', ratio: '人物占画面下方1/4，梯田全景为主体', angle: '平拍' }
          },
          {
            id: 'lji-p2',
            name: '田埂漫步',
            zone: '平安梯田',
            people: '单人',
            desc: '走在梯田田埂上，侧身行走，双臂微微展开保持平衡，望向远处的山峰，背景是层层叠叠的梯田。',
            composition: { direction: '竖构图', ratio: '人物居中，梯田在两侧延伸', angle: '平拍' }
          },
          {
            id: 'lji-p3',
            name: '村寨木楼',
            zone: '壮族村寨',
            people: '单人',
            desc: '站在壮族木楼前，侧身靠着木柱，望向远处的梯田，背景是古朴的木质建筑。',
            composition: { direction: '竖构图', ratio: '人物占画面1/3，木楼建筑为背景', angle: '平拍' }
          }
        ]
      }
    ]
  },
  {
    id: 'lijiang',
    name: '丽江',
    spots: [
      {
        id: 'gucheng',
        name: '丽江古城',
        city: '丽江',
        tags: ['古城', '纳西', '文艺'],
        theme: { from: '#8D6E63', to: '#FFF9C4' },
        zones: ['四方街', '木府', '束河古镇'],
        outfits: [
          {
            id: 'gc-o1',
            name: '古城·纳西民族风',
            season: ['春', '秋'],
            style: '国风',
            items: { top: '纳西族风格上衣或改良民族服饰，深蓝或黑色', bottom: '阔腿裤或半身裙', shoes: '布鞋', acc: '纳西族头饰+流苏耳环' },
            reason: '丽江古城是纳西族聚居地，纳西民族风穿搭与古城文化高度契合，深蓝黑色系在古城背景下显得神秘而美丽。'
          },
          {
            id: 'gc-o2',
            name: '古城·文艺清新',
            season: ['春', '夏'],
            style: '清新',
            items: { top: '白色棉麻衬衫或宽松T恤', bottom: '碎花半身裙或阔腿裤', shoes: '帆布鞋或凉鞋', acc: '草帽+帆布包' },
            reason: '丽江古城有浓厚的文艺气息，清新休闲风与古城的悠闲氛围相符，在古城街道上漫步拍摄自然随性。'
          },
          {
            id: 'gc-o3',
            name: '古城·复古雅致',
            season: ['秋', '冬'],
            style: '复古',
            items: { top: '复古格纹西装或毛呢外套', bottom: '高腰半身裙', shoes: '踝靴', acc: '贝雷帽+皮质小包' },
            reason: '秋冬丽江古城气温适宜，复古雅致风与古城的历史氛围相得益彰，在木府前拍摄有大片感。'
          }
        ],
        poses: [
          {
            id: 'gc-p1',
            name: '四方街水车',
            zone: '四方街',
            people: '单人',
            desc: '站在四方街水车旁，侧身靠着水车，一手轻触水车木轮，望向古城街道，背景是古城建筑和水车。',
            composition: { direction: '竖构图', ratio: '人物占画面1/2，水车和古城为背景', angle: '平拍' }
          },
          {
            id: 'gc-p2',
            name: '木府门前',
            zone: '木府',
            people: '单人',
            desc: '站在木府大门前，背对镜头，面朝木府，双手自然垂落，利用木府的宏伟建筑作为背景。',
            composition: { direction: '竖构图', ratio: '人物占画面下方1/4，木府建筑为主体', angle: '平拍' }
          },
          {
            id: 'gc-p3',
            name: '古城小巷',
            zone: '束河古镇',
            people: '单人',
            desc: '走在古城幽静的小巷中，侧身行走，一手轻触石墙，望向巷子深处，利用小巷的纵深感形成透视构图。',
            composition: { direction: '竖构图', ratio: '人物占画面1/3，小巷延伸至远处', angle: '平拍' }
          }
        ]
      },
      {
        id: 'yulong',
        name: '玉龙雪山',
        city: '丽江',
        tags: ['雪山', '壮观', '自然'],
        theme: { from: '#1565C0', to: '#E3F2FD' },
        zones: ['蓝月谷', '冰川公园', '云杉坪'],
        outfits: [
          {
            id: 'yls-o1',
            name: '雪山·户外探险',
            season: ['春', '夏', '秋'],
            style: '清新',
            items: { top: '速干冲锋衣，鲜艳色系（红色或橙色）', bottom: '户外裤', shoes: '登山鞋', acc: '棒球帽+双肩包' },
            reason: '玉龙雪山海拔高，户外装备是必须的，鲜艳的冲锋衣在白色雪山背景下极为突出，安全又出片。'
          },
          {
            id: 'yls-o2',
            name: '雪山·蓝月谷清新',
            season: ['夏'],
            style: '清新',
            items: { top: '白色棉质衬衫', bottom: '浅蓝色阔腿裤', shoes: '运动鞋', acc: '草帽+帆布包' },
            reason: '蓝月谷湖水呈梦幻蓝色，白色和浅蓝色系与湖水颜色相呼应，在蓝月谷边拍摄清新梦幻。'
          },
          {
            id: 'yls-o3',
            name: '雪山·云杉坪国风',
            season: ['秋'],
            style: '国风',
            items: { top: '改良汉服上衣，白色或浅蓝', bottom: '飘逸长裙', shoes: '绣花鞋', acc: '发簪+油纸伞' },
            reason: '秋天云杉坪草甸金黄，白色汉服在金黄草甸和雪山背景下极为出片，有仙气飘飘的效果。'
          }
        ],
        poses: [
          {
            id: 'yls-p1',
            name: '蓝月谷倒影',
            zone: '蓝月谷',
            people: '单人',
            desc: '站在蓝月谷湖边，侧身低头看向湖面，利用湖面倒影与雪山形成对称构图，人物作为点缀。',
            composition: { direction: '竖构图', ratio: '雪山与倒影各占一半，人物在侧边', angle: '平拍，与水面齐平' }
          },
          {
            id: 'yls-p2',
            name: '雪山仰望',
            zone: '冰川公园',
            people: '单人',
            desc: '站在冰川公园观景台，仰头望向玉龙雪山主峰，双臂展开，感受雪山的震撼。',
            composition: { direction: '竖构图', ratio: '人物占画面下方1/4，雪山为主体', angle: '大仰拍，展现雪山高度' }
          },
          {
            id: 'yls-p3',
            name: '云杉坪草甸',
            zone: '云杉坪',
            people: '单人',
            desc: '站在云杉坪草甸上，双臂展开，仰头望向天空，背景是金黄色草甸和远处的雪山。',
            composition: { direction: '横构图', ratio: '人物占画面下方1/3，草甸和雪山为主体', angle: '平拍' }
          }
        ]
      },
      {
        id: 'lashihai',
        name: '拉市海',
        city: '丽江',
        tags: ['湿地', '骑马', '自然'],
        theme: { from: '#00695C', to: '#E0F2F1' },
        zones: ['湿地骑马区', '湖边栈道', '观鸟台'],
        outfits: [
          {
            id: 'lsh-o1',
            name: '拉市海·骑马清新',
            season: ['春', '夏', '秋'],
            style: '清新',
            items: { top: '宽松棉质衬衫或T恤', bottom: '牛仔裤或运动裤', shoes: '运动鞋或骑马靴', acc: '棒球帽+帆布包' },
            reason: '拉市海骑马是必体验项目，休闲运动风最适合骑马打卡，轻便的穿搭方便活动，也更贴近自然感。'
          },
          {
            id: 'lsh-o2',
            name: '拉市海·湿地文艺',
            season: ['秋'],
            style: '复古',
            items: { top: '米黄色针织衫', bottom: '棕色半身裙', shoes: '乐福鞋', acc: '贝雷帽+皮质小包' },
            reason: '秋天拉市海候鸟云集，暖色系穿搭与秋日湿地的色调相呼应，在湖边栈道拍摄诗意盎然。'
          },
          {
            id: 'lsh-o3',
            name: '拉市海·国风湖畔',
            season: ['春', '夏'],
            style: '国风',
            items: { top: '浅蓝色汉服上衣', bottom: '飘逸长裙', shoes: '绣花鞋', acc: '发簪+油纸伞' },
            reason: '拉市海湖水清澈，浅蓝色汉服与湖水颜色相呼应，在湖边撑伞拍摄有江南水乡的意境。'
          }
        ],
        poses: [
          {
            id: 'lsh-p1',
            name: '湿地骑马',
            zone: '湿地骑马区',
            people: '单人',
            desc: '骑在马背上，侧身望向远处的湖面和雪山，一手轻握缰绳，表情自然放松，背景是拉市海湿地风光。',
            composition: { direction: '横构图', ratio: '人物和马占画面1/2，湿地和雪山为背景', angle: '平拍' }
          },
          {
            id: 'lsh-p2',
            name: '湖边栈道',
            zone: '湖边栈道',
            people: '单人',
            desc: '走在湖边木质栈道上，侧身行走，一手轻扶栏杆，望向湖面，背景是拉市海和远处的玉龙雪山。',
            composition: { direction: '竖构图', ratio: '人物占画面1/3，湖面和雪山为背景', angle: '平拍' }
          },
          {
            id: 'lsh-p3',
            name: '观鸟台候鸟',
            zone: '观鸟台',
            people: '单人',
            desc: '站在观鸟台，仰头望向天空中飞翔的候鸟群，双臂微微展开，背景是蓝天和候鸟群。',
            composition: { direction: '竖构图', ratio: '人物占画面下方1/3，候鸟群在上方', angle: '仰拍' }
          }
        ]
      }
    ]
  },
  {
    id: 'zhangjiajie',
    name: '张家界',
    spots: [
      {
        id: 'tianmen',
        name: '天门山',
        city: '张家界',
        tags: ['奇峰', '玻璃栈道', '云海'],
        theme: { from: '#1B5E20', to: '#E8EAF6' },
        zones: ['天门洞', '玻璃栈道', '鬼谷栈道'],
        outfits: [
          {
            id: 'tmn-o1',
            name: '天门山·仙气飘飘',
            season: ['春', '夏'],
            style: '国风',
            items: { top: '白色或浅蓝色汉服上衣', bottom: '飘逸长裙', shoes: '绣花鞋', acc: '发簪+白色薄纱披肩' },
            reason: '天门山云雾缭绕，白色飘逸汉服在云海背景下有仙气飘飘的效果，是天门山最出片的穿搭。'
          },
          {
            id: 'tmn-o2',
            name: '天门山·户外探险',
            season: ['春', '夏', '秋'],
            style: '清新',
            items: { top: '速干T恤或户外衬衫，鲜艳色系', bottom: '户外裤', shoes: '登山鞋', acc: '棒球帽+双肩包' },
            reason: '天门山地形险峻，户外装备是必须的，鲜艳色系在绿色山峰背景下极为突出，安全又出片。'
          },
          {
            id: 'tmn-o3',
            name: '天门山·云海复古',
            season: ['秋'],
            style: '复古',
            items: { top: '棕色或墨绿色针织衫', bottom: '高腰阔腿裤', shoes: '登山鞋', acc: '贝雷帽+帆布包' },
            reason: '秋天天门山云海壮观，复古色系在云海背景下显得神秘而有质感，是天门山秋季打卡的最佳穿搭。'
          }
        ],
        poses: [
          {
            id: 'tmn-p1',
            name: '天门洞穿越',
            zone: '天门洞',
            people: '单人',
            desc: '站在天门洞洞口，利用天门洞的拱形作为天然画框，人物站在洞口，背景是洞外的蓝天和山峰。',
            composition: { direction: '竖构图', ratio: '天门洞拱形为框架，人物居中', angle: '平拍' }
          },
          {
            id: 'tmn-p2',
            name: '玻璃栈道',
            zone: '玻璃栈道',
            people: '单人',
            desc: '站在玻璃栈道上，低头看向脚下的悬崖，表情惊喜或勇敢，背景是透明玻璃下的万丈深渊。',
            composition: { direction: '竖构图', ratio: '人物占画面1/3，玻璃栈道延伸至远处', angle: '平拍或俯拍' }
          },
          {
            id: 'tmn-p3',
            name: '山顶云海',
            zone: '天门山顶',
            people: '单人',
            desc: '站在山顶观景台，双臂展开，仰头望天，背景是云雾缭绕的山峰，营造凌云之感。',
            composition: { direction: '竖构图', ratio: '人物占画面下方1/4，云海和山峰占主体', angle: '仰拍' }
          }
        ]
      }
    ]
  }
];
