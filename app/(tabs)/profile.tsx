import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Avatar } from '../../src/components/common/Avatar';
import { profileService } from '../../src/services/profile.service';
import { useAuthStore } from '../../src/store/auth.store';
import { LoadingState } from '../../src/components/common/LoadingState';

export default function Profile() {
  const authUser = useAuthStore((s) => s.user);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const p = await profileService.getMyProfile(authUser?.id);
        setProfile(p);
      } catch (err) {
        // ignore for now
      } finally {
        setLoading(false);
      }
    })();
  }, [authUser]);

  if (loading) return <LoadingState />;

  return (
    <View style={styles.container}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Avatar name={profile?.full_name ?? profile?.email ?? 'A'} size={72} />
        <View style={{ marginLeft: 12 }}>
          <Text style={styles.name}>{profile?.full_name ?? profile?.email ?? 'Asha W.'}</Text>
          <Text style={styles.meta}>{profile?.kayo_group ?? 'Cathedral Youth'} • {profile?.journey_stage ?? 'Grow'}</Text>
        </View>
      </View>

      <View style={{ marginTop: 24 }}>
        <Text style={{ fontWeight: '700' }}>My Journey</Text>
        <Text style={{ color: '#666', marginTop: 6 }}>See progress and recommended activities</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, padding: 20 }, name: { fontSize: 18, fontWeight: '700' }, meta: { color: '#666' } });
