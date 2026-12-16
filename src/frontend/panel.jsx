// Issue panel: the quest card for one ticket.
import React, { useEffect, useState } from 'react';
import ForgeReconciler, { Badge, Inline, Lozenge, ProgressBar, SectionMessage, Spinner, Stack, Strong, Text } from '@forge/react';
import { invoke } from '@forge/bridge';

function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  useEffect(() => {
    invoke('getIssueQuest').then(setData).catch(e => setError(String(e)));
  }, []);
  if (error) return <SectionMessage appearance="error" title="Could not load the quest"><Text>{error}</Text></SectionMessage>;
  if (!data) return <Spinner label="Loading quest" />;
  const { quest, paid, hero } = data;
  return (
    <Stack space="space.100">
      <Text><Strong>{quest.quest}</Strong></Text>
      <Inline space="space.100">
        <Lozenge appearance="moved">Rank {quest.rank}</Lozenge>
        <Badge appearance="primary">{quest.xp} XP</Badge>
        <Lozenge appearance={paid ? 'success' : 'default'}>{paid ? 'Reward paid' : quest.done ? 'Done, no hero assigned' : 'Open'}</Lozenge>
      </Inline>
      {hero ? (
        <Stack space="space.050">
          <Text>{hero.name}: level {hero.level}, {hero.xp} XP</Text>
          <ProgressBar value={hero.fraction} ariaLabel="Progress to the next level" />
        </Stack>
      ) : (
        <Text>Assign this ticket to claim the quest.</Text>
      )}
    </Stack>
  );
}

ForgeReconciler.render(<React.StrictMode><App /></React.StrictMode>);
