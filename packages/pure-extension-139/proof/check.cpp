// Extension after a successful run_pair.py. Reuse verified rows without
// treating a newly strengthened bound as having passed its product check.
#define main earlier_main
#include "replay.cpp"
#undef main
int main(int argc,char**argv) {
    require(argc==8,"usage: addendum k claims pairs prior1 prior2 prior3 prior4");
    budget=2*stoi(argv[1]);
    require(budget>264 && budget<=280,"extension exponent");
    load();buildSmall();
    for(int j=21;j<=127;j++)claim[U(1)<<j]=-2*j;
    string s,a,b;
    for(int i=4;i<8;i++){ifstream prior(argv[i]);
    require(bool(prior),"missing earlier rows");
    while(getline(prior,s)){
        size_t p=s.find(' '),q=s.find(' ',p+1);
        U n=number(s.substr(0,p)), h=number(s.substr(p+1,q-p-1));
        require(n>S && h<=280 && h>0,"earlier row");
        claim[n]=min(claim[n],-int(h));
    }
    require(prior.eof()&&!prior.bad(),"prior read error");
    }
    ifstream in(argv[2]);
    require(bool(in),"no extension rows");
    size_t expected=0;
    while(getline(in,s)){
        istringstream row(s);
        require(bool(row>>a>>b),"short new row");
        U n=number(a),h=number(b);
        require(n>S && h>0 && h<=U(budget) && claim[n]<=0,"duplicate or invalid row");
        claim[n]=int(h);
        ++expected;
    }
    require(in.eof()&&!in.bad(),"read error");
    in.clear();in.seekg(0);
    while(getline(in,s)) checkRow(s,~U(0));
    require(in.eof()&&!in.bad() && rows==static_cast<long long>(expected),"incomplete rows");
    checkLattices();
    ios::sync_with_stdio(false);cin.tie(nullptr);istream& pairs=cin;
    require(bool(pairs),"missing pairs");
    int t;
    long long nr=0;bool sealed=false;
    auto bound=[](U n){return max(lower(n),int(lower_bound(M+1,M+301,n)-M));};
    while(pairs>>a>>b>>t) {
        if(a=="0"){require(b=="0" && t==nr && nr>0,"bad frontier length"); sealed=true;break;}
        if(bound(number(a))+bound(number(b))<=t) cerr<<a<<" "<<b<<" "<<t<<" "<<bound(number(a))<<" "<<bound(number(b))<<endl; require(bound(number(a))+bound(number(b))>t,"open upper pair");
        nr++;
    }
    require(sealed && !(pairs>>a) && pairs.eof() && !pairs.bad() && nr>0,"incomplete outer pairs");
    cout<<"Extension rows "<<rows<<", sums "<<sumPairs<<", products "<<prodPairs<<", bridge pairs "<<nr<<"."<<endl;
}
