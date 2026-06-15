import React from 'react';
import { Card, Col, Icon, Row, Tag } from 'antd';
// eslint-disable-next-line import/extensions
import PageHeaderWrapper from '@/components/PageHeaderWrapper';

import styles from './WorldCup.less';

const bracketSides = [
  {
    key: 'left',
    title: '左半区晋级图谱',
    subtitle: '南美双强与欧洲劲旅同区对比',
    direction: 'left',
    teams: [
      {
        seed: 'A1',
        flag: '🇧🇷',
        country: '巴西',
        points: 9,
        wins: 3,
        goals: 8,
        goalDifference: 6,
        stage: '小组第一',
        next: '1/4 决赛 vs 荷兰',
        tagColor: 'green',
      },
      {
        seed: 'B2',
        flag: '🇳🇱',
        country: '荷兰',
        points: 7,
        wins: 2,
        goals: 6,
        goalDifference: 4,
        stage: '小组第二',
        next: '1/4 决赛 vs 巴西',
        tagColor: 'blue',
      },
      {
        seed: 'C1',
        flag: '🇦🇷',
        country: '阿根廷',
        points: 7,
        wins: 2,
        goals: 5,
        goalDifference: 3,
        stage: '小组第一',
        next: '1/4 决赛 vs 克罗地亚',
        tagColor: 'green',
      },
      {
        seed: 'D2',
        flag: '🇭🇷',
        country: '克罗地亚',
        points: 5,
        wins: 1,
        goals: 4,
        goalDifference: 1,
        stage: '小组第二',
        next: '1/4 决赛 vs 阿根廷',
        tagColor: 'orange',
      },
    ],
    rounds: [
      {
        name: '1/4 决赛',
        fixtures: ['巴西 vs 荷兰', '阿根廷 vs 克罗地亚'],
      },
      {
        name: '半决赛',
        fixtures: ['左半区胜者会师'],
      },
    ],
    finalist: {
      flag: '🇧🇷',
      country: '巴西',
      note: '预测晋级决赛',
      points: 9,
      goals: 8,
      goalDifference: 6,
    },
  },
  {
    key: 'right',
    title: '右半区晋级图谱',
    subtitle: '欧洲豪门与伊比利亚对抗路径',
    direction: 'right',
    teams: [
      {
        seed: 'E1',
        flag: '🇫🇷',
        country: '法国',
        points: 9,
        wins: 3,
        goals: 9,
        goalDifference: 7,
        stage: '小组第一',
        next: '1/4 决赛 vs 德国',
        tagColor: 'green',
      },
      {
        seed: 'F2',
        flag: '🇩🇪',
        country: '德国',
        points: 6,
        wins: 2,
        goals: 7,
        goalDifference: 4,
        stage: '小组第二',
        next: '1/4 决赛 vs 法国',
        tagColor: 'blue',
      },
      {
        seed: 'G1',
        flag: '🇪🇸',
        country: '西班牙',
        points: 6,
        wins: 2,
        goals: 8,
        goalDifference: 5,
        stage: '小组第一',
        next: '1/4 决赛 vs 葡萄牙',
        tagColor: 'green',
      },
      {
        seed: 'H2',
        flag: '🇵🇹',
        country: '葡萄牙',
        points: 6,
        wins: 2,
        goals: 6,
        goalDifference: 3,
        stage: '小组第二',
        next: '1/4 决赛 vs 西班牙',
        tagColor: 'blue',
      },
    ],
    rounds: [
      {
        name: '1/4 决赛',
        fixtures: ['法国 vs 德国', '西班牙 vs 葡萄牙'],
      },
      {
        name: '半决赛',
        fixtures: ['右半区胜者会师'],
      },
    ],
    finalist: {
      flag: '🇫🇷',
      country: '法国',
      note: '预测晋级决赛',
      points: 9,
      goals: 9,
      goalDifference: 7,
    },
  },
];

const summary = [
  {
    label: '参赛国家',
    value: '8',
    suffix: '队',
  },
  {
    label: '最高积分',
    value: '9',
    suffix: '分',
  },
  {
    label: '最多进球',
    value: '9',
    suffix: '球',
  },
];

const TeamCard = ({ team, align }) => (
  <div className={`${styles.teamCard} ${align === 'right' ? styles.teamCardRight : ''}`}>
    <div className={styles.teamHeader}>
      <span className={styles.flag} role="img" aria-label={`${team.country} 国旗`}>
        {team.flag}
      </span>
      <div className={styles.teamTitle}>
        <div>
          <span className={styles.country}>{team.country}</span>
          <Tag color={team.tagColor}>{team.stage}</Tag>
        </div>
        <span className={styles.seed}>{team.seed}</span>
      </div>
    </div>
    <div className={styles.stats}>
      <span>
        <strong>{team.points}</strong>
        积分
      </span>
      <span>
        <strong>{team.wins}</strong>胜
      </span>
      <span>
        <strong>{team.goals}</strong>
        进球
      </span>
      <span>
        <strong>{team.goalDifference > 0 ? `+${team.goalDifference}` : team.goalDifference}</strong>
        净胜球
      </span>
    </div>
    <div className={styles.nextStep}>{team.next}</div>
  </div>
);

const RoundCard = ({ round, reverse }) => (
  <div className={`${styles.roundCard} ${reverse ? styles.roundCardReverse : ''}`}>
    <div className={styles.roundTitle}>{round.name}</div>
    {round.fixtures.map(fixture => (
      <div className={styles.fixture} key={fixture}>
        {fixture}
      </div>
    ))}
  </div>
);

const BracketSide = ({ side }) => {
  const reverse = side.direction === 'right';
  return (
    <Card bordered={false} className={styles.sideCard} title={side.title}>
      <div className={styles.sideSubtitle}>{side.subtitle}</div>
      <Row gutter={16} type="flex" align="middle" className={reverse ? styles.reverseRow : ''}>
        <Col xl={15} lg={24} md={15} sm={24} xs={24}>
          <div className={styles.teams}>
            {side.teams.map(team => (
              <TeamCard team={team} align={side.direction} key={team.country} />
            ))}
          </div>
        </Col>
        <Col xl={9} lg={24} md={9} sm={24} xs={24}>
          <div className={styles.rounds}>
            {side.rounds.map(round => (
              <RoundCard round={round} reverse={reverse} key={round.name} />
            ))}
          </div>
        </Col>
      </Row>
      <div className={`${styles.finalist} ${reverse ? styles.finalistRight : ''}`}>
        <Icon type={reverse ? 'arrow-left' : 'arrow-right'} />
        <span
          className={styles.finalistFlag}
          role="img"
          aria-label={`${side.finalist.country} 国旗`}
        >
          {side.finalist.flag}
        </span>
        <strong>{side.finalist.country}</strong>
        <span>{side.finalist.note}</span>
        <small>
          {side.finalist.points} 分 / {side.finalist.goals} 进球 / 净胜球 +
          {side.finalist.goalDifference}
        </small>
      </div>
    </Card>
  );
};

const WorldCup = () => (
  <PageHeaderWrapper
    title="国家队晋级左右对比流程图"
    content="标注各国家国旗、已有积分、胜场、进球数和净胜球，并以左右半区对照方式展示晋级路径。"
  >
    <div className={styles.worldCup}>
      <Row gutter={24} className={styles.summaryRow}>
        {summary.map(item => (
          <Col md={8} sm={24} xs={24} key={item.label}>
            <Card bordered={false}>
              <div className={styles.summaryItem}>
                <span>{item.label}</span>
                <strong>
                  {item.value}
                  <small>{item.suffix}</small>
                </strong>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={24} type="flex" align="stretch">
        <Col xl={10} lg={24} md={24} sm={24} xs={24}>
          <BracketSide side={bracketSides[0]} />
        </Col>
        <Col xl={4} lg={24} md={24} sm={24} xs={24}>
          <Card bordered={false} className={styles.championCard}>
            <span className={styles.trophy} role="img" aria-label="冠军奖杯">
              🏆
            </span>
            <div className={styles.championTitle}>决赛中心</div>
            <div className={styles.championMatch}>
              <span>
                <span role="img" aria-label="巴西国旗">
                  🇧🇷
                </span>
                巴西
              </span>
              <Icon type="swap" />
              <span>
                <span role="img" aria-label="法国国旗">
                  🇫🇷
                </span>
                法国
              </span>
            </div>
            <p>左右半区胜者在此汇合，便于对比两条晋级路径的积分和进球表现。</p>
          </Card>
        </Col>
        <Col xl={10} lg={24} md={24} sm={24} xs={24}>
          <BracketSide side={bracketSides[1]} />
        </Col>
      </Row>
    </div>
  </PageHeaderWrapper>
);

export default WorldCup;
