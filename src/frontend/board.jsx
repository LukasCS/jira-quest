// Project page: open quests and the party leaderboard.
import React, { useEffect, useState } from 'react';
import ForgeReconciler, {
  Badge, Box, DynamicTable, Heading, Inline, Lozenge, ProgressBar, SectionMessage, Spinner, Stack, Strong, Text,
} from '@forge/react';
import { invoke } from '@forge/bridge';

const RANK_LOOK = { S: 'removed', A: 'moved', B: 'inprogress', C: 'new', D: 'default', '-': 'default' };
const KIND_WORD = { monster: 'Bug', quest: 'Story', errand: 'Task', side: 'Sub-task', campaign: 'Epic' };

function questRows(quests) {
  return quests.map(q => ({
    key: q.key,
    cells: [
      { key: 'rank', content: <Lozenge appearance={RANK_LOOK[q.rank]}>{q.rank}</Lozenge> },
      { key: 'quest', content: <Text><Strong>{q.key}</Strong> {q.quest}</Text> },
      { key: 'kind', content: <Text>{KIND_WORD[q.kind] || q.kind}</Text> },
      { key: 'xp', content: <Badge appearance="primary">{q.xp} XP</Badge> },
      { key: 'who', content: <Text>{q.assignee ? q.assignee.displayName : 'Unclaimed'}</Text> },
    ],
  }));
}

function Hero({ h, place }) {
  return (
    <Box padding="space.100">
      <Stack space="space.050">
        <Inline space="space.100" alignBlock="center">
          <Text><Strong>{place}. {h.name}</Strong></Text>
          <Lozenge appearance="inprogress">Level {h.level}</Lozenge>
          <Text>{h.heroClass}</Text>
          <Badge>{h.xp} XP</Badge>
        </Inline>
        <ProgressBar value={h.fraction} ariaLabel={`${h.into} of ${h.needed} XP to the next level`} />
        <Text>{h.into} / {h.needed} XP to level {h.level + 1} · {h.quests} quests done</Text>
      </Stack>
    </Box>
  );
}

function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  useEffect(() => {
    invoke('getBoard').then(setData).catch(e => setError(String(e)));
  }, []);
  if (error) return <SectionMessage appearance="error" title="Could not load the quest board"><Text>{error}</Text></SectionMessage>;
  if (!data) return <Spinner label="Loading quests" />;
  return (
    <Stack space="space.300">
      <Heading size="large">Quest board for {data.projectKey}</Heading>
      <Stack space="space.100">
        <Heading size="medium">Party</Heading>
        {data.heroes.length === 0
          ? <Text>No quests finished yet. Move a ticket to Done to earn the first XP.</Text>
          : data.heroes.map((h, i) => <Hero key={h.accountId} h={h} place={i + 1} />)}
      </Stack>
      <Stack space="space.100">
        <Heading size="medium">Open quests ({data.quests.length})</Heading>
        <DynamicTable
          head={{ cells: ['Rank', 'Quest', 'Type', 'Reward', 'Hero'].map(c => ({ key: c, content: c })) }}
          rows={questRows(data.quests)}
          rowsPerPage={15}
          emptyView="No open tickets in this project."
        />
      </Stack>
      {data.recent.length > 0 && (
        <Stack space="space.050">
          <Heading size="medium">Recent</Heading>
          {data.recent.map((e, i) => (
            <Text key={i}>
              {e.type === 'xp' && `${e.name} earned ${e.xp} XP: ${e.quest}`}
              {e.type === 'xp-revoked' && `${e.key} was reopened: ${e.name} gives back ${e.xp} XP`}
              {e.type === 'level-up' && `${e.name} reached level ${e.level}`}
              {e.type === 'level-down' && `${e.name} dropped to level ${e.level}`}
              {e.type === 'achievement' && `${e.name} unlocked ${e.title}`}
            </Text>
          ))}
        </Stack>
      )}
    </Stack>
  );
}

ForgeReconciler.render(<React.StrictMode><App /></React.StrictMode>);
